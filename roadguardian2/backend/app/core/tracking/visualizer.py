import cv2
import numpy as np
from datetime import datetime
from typing import List
from app.core.tracking.config import STATE_COLORS
from app.core.tracking.tracking_models import TrackedObject
from app.core.vision.frame_processor import FrameProcessor
from app.schemas.detection import ObjectCount

class TrackingVisualizer:
    """
    Renders multi-object tracking HUD onto OpenCV frames:
    Bounding Box, Track ID, Trajectory Trail Line, State Badge, Velocity, Lane, FPS, and Timestamp.
    """
    @staticmethod
    def draw_tracking_hud(
        frame: np.ndarray,
        tracks: List[TrackedObject],
        fps: float = 0.0,
        source_label: str = "LIVE TRACKING"
    ) -> np.ndarray:
        if frame is None or frame.size == 0:
            return frame

        annotated = frame.copy()
        height, width = annotated.shape[:2]

        for track in tracks:
            color = STATE_COLORS.get(track.state.value, (200, 200, 200))
            x1, y1, x2, y2 = track.bbox.x1, track.bbox.y1, track.bbox.x2, track.bbox.y2

            # 1. Draw Bounding Box with double corner accents
            cv2.rectangle(annotated, (x1, y1), (x2, y2), color, 2)
            corner_len = min(15, max(5, int((x2 - x1) * 0.15)))
            cv2.line(annotated, (x1, y1), (x1 + corner_len, y1), color, 4)
            cv2.line(annotated, (x1, y1), (x1, y1 + corner_len), color, 4)
            cv2.line(annotated, (x2, y1), (x2 - corner_len, y1), color, 4)
            cv2.line(annotated, (x2, y1), (x2, y1 + corner_len), color, 4)
            cv2.line(annotated, (x1, y2), (x1 + corner_len, y2), color, 4)
            cv2.line(annotated, (x1, y2), (x1, y2 - corner_len), color, 4)
            cv2.line(annotated, (x2, y2), (x2 - corner_len, y2), color, 4)
            cv2.line(annotated, (x2, y2), (x2, y2 - corner_len), color, 4)

            # 2. Draw Trajectory Line Tail
            if len(track.trajectory) >= 2:
                points = track.trajectory
                for i in range(1, len(points)):
                    pt1 = (points[i - 1].x, points[i - 1].y)
                    pt2 = (points[i].x, points[i].y)
                    # Fade thickness & intensity
                    alpha = float(i) / len(points)
                    thickness = max(1, int(alpha * 3))
                    cv2.line(annotated, pt1, pt2, color, thickness)

            # 3. Top Label Badge: Track ID & Class
            label = f"#TRK-{track.track_id:02d} | {track.object_class.upper()} {int(track.confidence * 100)}%"
            (text_w, text_h), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.42, 1)
            badge_y1 = max(0, y1 - text_h - 8)
            cv2.rectangle(annotated, (x1, badge_y1), (x1 + text_w + 10, y1), color, -1)
            cv2.putText(
                annotated, 
                label, 
                (x1 + 5, y1 - 4), 
                cv2.FONT_HERSHEY_SIMPLEX, 
                0.42, 
                (0, 0, 0), 
                1, 
                cv2.LINE_AA
            )

            # 4. Bottom Sub-Label: Velocity, Lane, and State
            sub_label = f"{track.velocity:.0f} MPH | {track.lane.upper()} | {track.state.value}"
            (sub_w, sub_h), _ = cv2.getTextSize(sub_label, cv2.FONT_HERSHEY_SIMPLEX, 0.38, 1)
            cv2.rectangle(annotated, (x1, y2), (x1 + sub_w + 8, y2 + sub_h + 6), (15, 23, 42), -1)
            cv2.rectangle(annotated, (x1, y2), (x1 + sub_w + 8, y2 + sub_h + 6), color, 1)
            cv2.putText(
                annotated, 
                sub_label, 
                (x1 + 4, y2 + sub_h + 2), 
                cv2.FONT_HERSHEY_SIMPLEX, 
                0.38, 
                (248, 250, 252), 
                1, 
                cv2.LINE_AA
            )

        # 5. Top Header Telemetry Banner
        banner_height = 36
        banner = np.zeros((banner_height, width, 3), dtype=np.uint8)
        banner[:] = (12, 16, 24)
        annotated[0:banner_height, 0:width] = cv2.addWeighted(
            annotated[0:banner_height, 0:width], 0.2, banner, 0.8, 0
        )

        timestamp_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        status_text = f"BYTETRACK PERCEPTION // {source_label}"
        cv2.putText(annotated, status_text, (12, 23), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (6, 182, 212), 1, cv2.LINE_AA)

        active_vehicles = sum(1 for t in tracks if t.object_class != "Person")
        stationary_cnt = sum(1 for t in tracks if t.state == "STATIONARY")
        
        telemetry = f"TRACKS: {len(tracks)} | VEHICLES: {active_vehicles} | STAT: {stationary_cnt} | FPS: {fps:.1f} | {timestamp_str}"
        (tw, _), _ = cv2.getTextSize(telemetry, cv2.FONT_HERSHEY_SIMPLEX, 0.40, 1)
        cv2.putText(annotated, telemetry, (width - tw - 12, 23), cv2.FONT_HERSHEY_SIMPLEX, 0.40, (16, 185, 129), 1, cv2.LINE_AA)

        return annotated
