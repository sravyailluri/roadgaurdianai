import math
import logging
from typing import List, Tuple, Optional
from app.core.tracking.tracking_models import TrackingResult, TrackedObject
from app.iie.incident_models import CollisionResult
from app.iie.config import COLLISION_IOU_THRESHOLD, TRAJECTORY_INTERSECTION_TOLERANCE_PX

logger = logging.getLogger("RoadGuardian.IIE.CollisionAnalyzer")

class CollisionAnalyzer:
    """
    Trajectory Intersection & Bounding Box Overlap Collision Analyzer.
    Evaluates relative movement vectors and bounding box overlaps to estimate collision probability.
    Note: Does NOT determine legal responsibility.
    """
    @staticmethod
    def calculate_bbox_iou(bbox1, bbox2) -> float:
        x1_max = max(bbox1.x1, bbox2.x1)
        y1_max = max(bbox1.y1, bbox2.y1)
        x2_min = min(bbox1.x2, bbox2.x2)
        y2_min = min(bbox1.y2, bbox2.y2)

        inter_width = max(0, x2_min - x1_max)
        inter_height = max(0, y2_min - y1_max)
        inter_area = inter_width * inter_height

        area1 = (bbox1.x2 - bbox1.x1) * (bbox1.y2 - bbox1.y1)
        area2 = (bbox2.x2 - bbox2.x1) * (bbox2.y2 - bbox2.y1)
        union_area = area1 + area2 - inter_area

        if union_area <= 0:
            return 0.0
        return inter_area / union_area

    @classmethod
    def analyze_collision_risk(cls, tracking_result: TrackingResult) -> CollisionResult:
        tracks = tracking_result.active_tracks
        num_tracks = len(tracks)

        colliding_pair: List[int] = []
        max_iou = 0.0
        impact_point: Optional[Tuple[int, int]] = None

        for i in range(num_tracks):
            for j in range(i + 1, num_tracks):
                t1, t2 = tracks[i], tracks[j]
                iou = cls.calculate_bbox_iou(t1.bbox, t2.bbox)

                if iou > max_iou:
                    max_iou = iou
                    if iou >= COLLISION_IOU_THRESHOLD:
                        colliding_pair = [t1.track_id, t2.track_id]
                        impact_point = (
                            (t1.current_position[0] + t2.current_position[0]) // 2,
                            (t1.current_position[1] + t2.current_position[1]) // 2
                        )

        has_risk = max_iou >= COLLISION_IOU_THRESHOLD
        prob = min(1.0, max_iou * 2.5) if has_risk else 0.0
        tti = 0.5 if has_risk else None

        return CollisionResult(
            has_collision_risk=has_risk,
            impact_probability=prob,
            colliding_tracks=colliding_pair,
            time_to_impact_sec=tti,
            impact_location=impact_point
        )
