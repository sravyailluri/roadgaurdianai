import logging
from datetime import datetime
from typing import List, Tuple
from app.schemas.detection import DetectionResult, ObjectCount
from app.core.tracking.tracker import ByteTracker
from app.core.tracking.visualizer import TrackingVisualizer
from app.core.tracking.tracking_models import TrackedObject, TrackingResult, EntryExitEvent

logger = logging.getLogger("RoadGuardian.TrackingEngine")

class TrackingEngine:
    """
    Multi-Object Tracking Engine orchestrator for RoadGuardian AI Phase 3.
    Consumes DetectionResult objects from the Vision Engine, executes ByteTrack tracking,
    and returns rich TrackingResult telemetry schemas.
    """
    def __init__(self):
        self.tracker = ByteTracker()
        logger.info("TrackingEngine ByteTrack multi-object tracking pipeline initialized.")

    def track_frame(
        self, 
        detections: List[DetectionResult], 
        frame_number: int = 0, 
        timestamp: str = None, 
        frame_width: int = 1280
    ) -> Tuple[List[TrackedObject], List[EntryExitEvent]]:
        """
        Core Tracking Method.
        Accepts raw YOLO detection results and passes them through ByteTrack.
        """
        if timestamp is None:
            timestamp = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        active_tracks, events = self.tracker.update(detections, timestamp, frame_number, frame_width)
        return active_tracks, events

    def compute_result_schema(
        self, 
        active_tracks: List[TrackedObject], 
        events: List[EntryExitEvent], 
        frame_number: int = 0, 
        timestamp: str = None
    ) -> TrackingResult:
        if timestamp is None:
            timestamp = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        stats = ObjectCount()
        vehicle_classes = {"Car", "Truck", "Bus", "Motorcycle", "Bicycle"}
        
        tracked_vehicles = 0
        tracked_persons = 0
        stationary_count = 0

        for trk in active_tracks:
            c = trk.object_class
            if c == "Car":
                stats.cars += 1
            elif c == "Truck":
                stats.trucks += 1
            elif c == "Bus":
                stats.buses += 1
            elif c == "Motorcycle":
                stats.motorcycles += 1
            elif c == "Bicycle":
                stats.bicycles += 1
            elif c == "Person":
                stats.persons += 1

            if c in vehicle_classes:
                tracked_vehicles += 1
                stats.total_vehicles += 1
            elif c == "Person":
                tracked_persons += 1

            if trk.state.value == "STATIONARY":
                stationary_count += 1

        stats.total_objects = len(active_tracks)

        return TrackingResult(
            frame_number=frame_number,
            timestamp=timestamp,
            active_tracks=active_tracks,
            events=events,
            statistics=stats,
            tracked_vehicles_count=tracked_vehicles,
            tracked_persons_count=tracked_persons,
            stationary_count=stationary_count
        )

# Singleton instance
tracking_engine = TrackingEngine()
