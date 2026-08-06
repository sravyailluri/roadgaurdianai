import numpy as np
import time
from typing import List, Tuple, Dict
from scipy.optimize import linear_sum_assignment

from app.schemas.detection import DetectionResult, BoundingBox
from app.core.tracking.config import (
    HIGH_CONF_THRESHOLD, 
    LOW_CONF_THRESHOLD, 
    IOU_THRESHOLD_STAGE1, 
    IOU_THRESHOLD_STAGE2, 
    MAX_LOST_FRAMES
)
from app.core.tracking.kalman_filter import KalmanFilter2D
from app.core.tracking.trajectory_manager import TrajectoryManager
from app.core.tracking.lane_manager import LaneManager
from app.core.tracking.object_state import ObjectStateMachine
from app.core.tracking.transition_manager import TransitionManager
from app.core.tracking.tracking_models import TrackedObject, TrackState, EntryExitEvent

def calculate_iou(box1: BoundingBox, box2: BoundingBox) -> float:
    """Calculates Intersection over Union (IoU) between two bounding boxes."""
    x1 = max(box1.x1, box2.x1)
    y1 = max(box1.y1, box2.y1)
    x2 = min(box1.x2, box2.x2)
    y2 = min(box1.y2, box2.y2)

    intersection = max(0, x2 - x1) * max(0, y2 - y1)
    area1 = (box1.x2 - box1.x1) * (box1.y2 - box1.y1)
    area2 = (box2.x2 - box2.x1) * (box2.y2 - box2.y1)

    union = area1 + area2 - intersection
    if union <= 0:
        return 0.0
    return float(intersection / union)

class ByteTrackInstance:
    """Internal track structure holding Kalman Filter state and trajectory telemetry."""
    def __init__(self, track_id: int, detection: DetectionResult, timestamp: str, frame_number: int):
        self.track_id = track_id
        self.object_class = detection.class_name
        self.confidence = detection.confidence
        self.bbox = detection.bbox
        self.frame_count = 1
        self.lost_frames = 0
        self.start_time = time.time()
        self.timestamp = timestamp
        self.state = TrackState.NEW
        self.lane = "Lane 2 (Center)"

        cx = (detection.bbox.x1 + detection.bbox.x2) // 2
        cy = (detection.bbox.y1 + detection.bbox.y2) // 2
        self.current_position = (cx, cy)
        self.previous_position = (cx, cy)

        # Kalman Filter setup
        self.kf = KalmanFilter2D()
        w = detection.bbox.x2 - detection.bbox.x1
        h = detection.bbox.y2 - detection.bbox.y1
        measurement = np.array([cx, cy, w / max(1.0, float(h)), float(h)])
        self.mean, self.covariance = self.kf.initiate(measurement)

        # Trajectory Manager
        self.trajectory_manager = TrajectoryManager()
        self.trajectory_manager.add_point(cx, cy, timestamp, frame_number)

    def predict(self):
        self.mean, self.covariance = self.kf.predict(self.mean, self.covariance)
        # Update predicted bbox
        cx, cy, aspect, h = self.mean[:4]
        w = aspect * h
        x1, y1 = int(cx - w / 2), int(cy - h / 2)
        x2, y2 = int(cx + w / 2), int(cy + h / 2)
        self.bbox = BoundingBox(x1=max(0, x1), y1=max(0, y1), x2=max(x1 + 1, x2), y2=max(y1 + 1, y2))

    def update(self, detection: DetectionResult, timestamp: str, frame_number: int, frame_width: int):
        self.confidence = detection.confidence
        self.bbox = detection.bbox
        self.previous_position = self.current_position
        
        cx = (detection.bbox.x1 + detection.bbox.x2) // 2
        cy = (detection.bbox.y1 + detection.bbox.y2) // 2
        self.current_position = (cx, cy)

        # Update Kalman Filter
        w = detection.bbox.x2 - detection.bbox.x1
        h = detection.bbox.y2 - detection.bbox.y1
        measurement = np.array([cx, cy, w / max(1.0, float(h)), float(h)])
        self.mean, self.covariance = self.kf.update(self.mean, self.covariance, measurement)

        # Update Trajectory & Lane
        self.trajectory_manager.add_point(cx, cy, timestamp, frame_number)
        new_lane = LaneManager.determine_lane(cx, detection.bbox.y2, frame_width)
        self.lane = new_lane

        self.frame_count += 1
        self.lost_frames = 0
        self.timestamp = timestamp

        # Update State Machine
        displacement = self.trajectory_manager.calculate_displacement()
        self.state = ObjectStateMachine.update_state(
            current_state=self.state,
            frame_count=self.frame_count,
            displacement=displacement,
            is_matched=True,
            lost_frames=self.lost_frames,
            max_lost=MAX_LOST_FRAMES
        )

    def mark_lost(self):
        self.lost_frames += 1
        displacement = self.trajectory_manager.calculate_displacement()
        self.state = ObjectStateMachine.update_state(
            current_state=self.state,
            frame_count=self.frame_count,
            displacement=displacement,
            is_matched=False,
            lost_frames=self.lost_frames,
            max_lost=MAX_LOST_FRAMES
        )

    def to_schema(self, fps: float = 30.0) -> TrackedObject:
        time_alive = round(time.time() - self.start_time, 1)
        velocity = self.trajectory_manager.calculate_velocity(fps=fps)
        
        return TrackedObject(
            track_id=self.track_id,
            object_class=self.object_class,
            confidence=self.confidence,
            bbox=self.bbox,
            current_position=self.current_position,
            previous_position=self.previous_position,
            velocity=velocity,
            trajectory=self.trajectory_manager.trajectory_history,
            frame_count=self.frame_count,
            timestamp=self.timestamp,
            time_alive=time_alive,
            state=self.state,
            lane=self.lane
        )


class ByteTracker:
    """
    ByteTrack Multi-Object Tracker implementation.
    Assigns persistent track IDs across frames using 2-stage IoU and Kalman Filter state estimation.
    """
    def __init__(self):
        self.next_id = 1
        self.tracked_objects: Dict[int, ByteTrackInstance] = {}

    def update(
        self, 
        detections: List[DetectionResult], 
        timestamp: str, 
        frame_number: int, 
        frame_width: int = 1280
    ) -> Tuple[List[TrackedObject], List[EntryExitEvent]]:
        
        events: List[EntryExitEvent] = []

        # Step 1: Predict new locations for all existing tracks using Kalman Filter
        for track in self.tracked_objects.values():
            track.predict()

        # Step 2: Separate detections into High Confidence & Low Confidence sets
        high_dets = [d for d in detections if d.confidence >= HIGH_CONF_THRESHOLD]
        low_dets = [d for d in detections if LOW_CONF_THRESHOLD <= d.confidence < HIGH_CONF_THRESHOLD]

        active_track_ids = list(self.tracked_objects.keys())
        unmatched_high_dets = list(range(len(high_dets)))
        unmatched_tracks = list(active_track_ids)

        # Stage 1 Association: Match High Confidence Detections with Active Tracks
        if len(active_track_ids) > 0 and len(high_dets) > 0:
            iou_matrix = np.zeros((len(active_track_ids), len(high_dets)), dtype=np.float32)
            for i, tid in enumerate(active_track_ids):
                for j, det in enumerate(high_dets):
                    iou_matrix[i, j] = calculate_iou(self.tracked_objects[tid].bbox, det.bbox)

            row_ind, col_ind = linear_sum_assignment(-iou_matrix)

            matched_track_ids = []
            unmatched_high_dets = list(range(len(high_dets)))
            unmatched_tracks = list(active_track_ids)

            for r, c in zip(row_ind, col_ind):
                if iou_matrix[r, c] >= IOU_THRESHOLD_STAGE1:
                    tid = active_track_ids[r]
                    self.tracked_objects[tid].update(high_dets[c], timestamp, frame_number, frame_width)
                    if tid in unmatched_tracks:
                        unmatched_tracks.remove(tid)
                    if c in unmatched_high_dets:
                        unmatched_high_dets.remove(c)

        # Stage 2 Association: Match Low Confidence Detections with Unmatched Lost Tracks
        if len(unmatched_tracks) > 0 and len(low_dets) > 0:
            iou_matrix_low = np.zeros((len(unmatched_tracks), len(low_dets)), dtype=np.float32)
            for i, tid in enumerate(unmatched_tracks):
                for j, det in enumerate(low_dets):
                    iou_matrix_low[i, j] = calculate_iou(self.tracked_objects[tid].bbox, det.bbox)

            row_ind_l, col_ind_l = linear_sum_assignment(-iou_matrix_low)
            stage2_matched_tracks = []

            for r, c in zip(row_ind_l, col_ind_l):
                if iou_matrix_low[r, c] >= IOU_THRESHOLD_STAGE2:
                    tid = unmatched_tracks[r]
                    self.tracked_objects[tid].update(low_dets[c], timestamp, frame_number, frame_width)
                    stage2_matched_tracks.append(tid)

            for tid in stage2_matched_tracks:
                unmatched_tracks.remove(tid)

        # Step 3: Handle Unmatched Tracks (Mark LOST or EXITED)
        exited_ids = []
        for tid in unmatched_tracks:
            track = self.tracked_objects[tid]
            track.mark_lost()
            if track.state == TrackState.EXITED:
                exited_ids.append(tid)
                events.append(TransitionManager.create_exit_event(
                    track_id=tid,
                    object_class=track.object_class,
                    frame_number=frame_number,
                    lane=track.lane
                ))

        for tid in exited_ids:
            del self.tracked_objects[tid]

        # Step 4: Create NEW tracks for unmatched High Confidence detections
        for c in unmatched_high_dets:
            det = high_dets[c]
            new_id = self.next_id
            self.next_id += 1
            
            new_track = ByteTrackInstance(new_id, det, timestamp, frame_number)
            new_track.lane = LaneManager.determine_lane(
                (det.bbox.x1 + det.bbox.x2) // 2, 
                det.bbox.y2, 
                frame_width
            )
            self.tracked_objects[new_id] = new_track
            
            events.append(TransitionManager.create_entry_event(
                track_id=new_id,
                object_class=det.class_name,
                frame_number=frame_number,
                lane=new_track.lane
            ))

        # Return schemas for all active tracks
        active_schemas = [t.to_schema() for t in self.tracked_objects.values() if t.state != TrackState.EXITED]
        return active_schemas, events
