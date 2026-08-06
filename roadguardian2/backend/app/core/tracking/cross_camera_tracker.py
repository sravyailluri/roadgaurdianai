import time
import logging
from typing import Dict, List, Optional, Tuple
from app.core.tracking.cross_camera_models import (
    CameraNode,
    CameraTopology,
    VehicleTransition,
    GlobalVehicleTrack,
    MissingVehicleEvent
)
from app.core.tracking.config import BLIND_SPOT_TIMEOUT_SEC, DEFAULT_HIGHWAY_SPEED_KMH

logger = logging.getLogger("RoadGuardian.CrossCameraTracker")

class CrossCameraTrackingEngine:
    """
    Modular Cross-Camera Tracking Engine for RoadGuardian AI.
    Tracks vehicle continuity across adjacent highway CCTV cameras, assigns Global Vehicle IDs,
    predicts next camera arrival times, and detects missing vehicles in blind spots.
    """
    def __init__(self):
        self.topology = CameraTopology(
            nodes={
                "CAM-01": CameraNode(camera_id="CAM-01", location_name="NH-44 KM 210", km_marker=210.0, adjacent_camera_ids=["CAM-02"]),
                "CAM-02": CameraNode(camera_id="CAM-02", location_name="NH-44 KM 214", km_marker=214.0, adjacent_camera_ids=["CAM-01", "CAM-03"]),
                "CAM-03": CameraNode(camera_id="CAM-03", location_name="NH-44 KM 219", km_marker=219.0, adjacent_camera_ids=["CAM-02"]),
            },
            distance_km={
                "CAM-01->CAM-02": 4.0,
                "CAM-02->CAM-01": 4.0,
                "CAM-02->CAM-03": 5.0,
                "CAM-03->CAM-02": 5.0,
            }
        )
        self.global_tracks: Dict[str, GlobalVehicleTrack] = {}
        self.active_transitions: Dict[str, VehicleTransition] = {} # key: transition_id
        self.missing_vehicle_events: List[MissingVehicleEvent] = []
        self._global_id_counter = 1000

        # Pre-populate sample tracks for initial dashboard view if needed
        self._initialize_sample_tracks()

    def _initialize_sample_tracks(self):
        now = time.time()
        sample_gt = GlobalVehicleTrack(
            global_vehicle_id="GV-8820",
            vehicle_class="car",
            current_camera_id="CAM-02",
            current_bytetrack_id=2,
            direction_of_travel="NORTHBOUND",
            first_seen_timestamp=now - 300,
            last_seen_timestamp=now - 10,
            journey_history=[
                {"camera_id": "CAM-01", "bytetrack_id": 12, "timestamp": now - 300, "status": "COMPLETED"},
                {"camera_id": "CAM-02", "bytetrack_id": 2, "timestamp": now - 10, "status": "CURRENT"}
            ],
            status="ACTIVE"
        )
        self.global_tracks[sample_gt.global_vehicle_id] = sample_gt

    def generate_global_id(self) -> str:
        self._global_id_counter += 1
        return f"GV-{self._global_id_counter}"

    def predict_next_camera(self, current_camera_id: str, direction_of_travel: str = "NORTHBOUND") -> Optional[str]:
        node = self.topology.nodes.get(current_camera_id)
        if not node or not node.adjacent_camera_ids:
            return None
        
        # Simple topology traversal logic based on KM markers or adjacent list
        if len(node.adjacent_camera_ids) == 1:
            return node.adjacent_camera_ids[0]
        
        # Select target camera based on KM marker direction
        target = node.adjacent_camera_ids[0]
        if direction_of_travel == "NORTHBOUND":
            # Higher KM marker
            adj_nodes = [self.topology.nodes[cid] for cid in node.adjacent_camera_ids if cid in self.topology.nodes]
            target_node = max(adj_nodes, key=lambda n: n.km_marker, default=None)
            if target_node:
                target = target_node.camera_id
        return target

    def estimate_travel_time_sec(self, origin_camera_id: str, target_camera_id: str, speed_kmh: float = DEFAULT_HIGHWAY_SPEED_KMH) -> float:
        pair_key = f"{origin_camera_id}->{target_camera_id}"
        dist_km = self.topology.distance_km.get(pair_key, 3.0)
        speed = max(speed_kmh, 20.0) # avoid division by zero
        travel_time_hours = dist_km / speed
        return travel_time_hours * 3600.0

    def register_vehicle_exit(
        self,
        camera_id: str,
        bytetrack_id: int,
        vehicle_class: str,
        direction_of_travel: str = "NORTHBOUND",
        exit_timestamp: Optional[float] = None,
        existing_global_id: Optional[str] = None
    ) -> VehicleTransition:
        ts = exit_timestamp or time.time()
        global_id = existing_global_id or self.generate_global_id()
        target_cam = self.predict_next_camera(camera_id, direction_of_travel) or "CAM-02"

        travel_time_sec = self.estimate_travel_time_sec(camera_id, target_cam)
        expected_arrival = ts + travel_time_sec

        transition = VehicleTransition(
            global_vehicle_id=global_id,
            vehicle_class=vehicle_class,
            origin_camera_id=camera_id,
            target_camera_id=target_cam,
            exit_timestamp=ts,
            exit_bytetrack_id=bytetrack_id,
            direction_of_travel=direction_of_travel,
            estimated_travel_time_sec=travel_time_sec,
            expected_arrival_time=expected_arrival,
            status="IN_TRANSIT"
        )

        trans_id = f"{global_id}_{camera_id}->{target_cam}"
        self.active_transitions[trans_id] = transition

        # Update or create GlobalVehicleTrack
        if global_id not in self.global_tracks:
            self.global_tracks[global_id] = GlobalVehicleTrack(
                global_vehicle_id=global_id,
                vehicle_class=vehicle_class,
                current_camera_id=None,
                current_bytetrack_id=None,
                direction_of_travel=direction_of_travel,
                first_seen_timestamp=ts,
                last_seen_timestamp=ts,
                journey_history=[{"camera_id": camera_id, "bytetrack_id": bytetrack_id, "timestamp": ts, "status": "EXITED"}],
                status="IN_TRANSIT"
            )
        else:
            gt = self.global_tracks[global_id]
            gt.status = "IN_TRANSIT"
            gt.last_seen_timestamp = ts
            gt.journey_history.append({"camera_id": camera_id, "bytetrack_id": bytetrack_id, "timestamp": ts, "status": "EXITED"})

        logger.info(f"CrossCameraTracker: Vehicle {global_id} ({vehicle_class}) exited {camera_id}. Target: {target_cam}, Est Arrival in {travel_time_sec:.1f}s")
        return transition

    def register_vehicle_entry(
        self,
        camera_id: str,
        bytetrack_id: int,
        vehicle_class: str,
        direction_of_travel: str = "NORTHBOUND",
        entry_timestamp: Optional[float] = None
    ) -> Tuple[Optional[str], Optional[VehicleTransition]]:
        ts = entry_timestamp or time.time()
        
        # Attempt to match with active in-transit transition targetting camera_id
        matched_trans_id = None
        matched_trans = None

        for trans_id, trans in self.active_transitions.items():
            if trans.status == "IN_TRANSIT" and trans.target_camera_id == camera_id:
                if trans.vehicle_class == vehicle_class or vehicle_class in ["car", "truck", "bus"]:
                    matched_trans_id = trans_id
                    matched_trans = trans
                    break

        if matched_trans:
            matched_trans.status = "ARRIVED"
            global_id = matched_trans.global_vehicle_id
            gt = self.global_tracks.get(global_id)
            if gt:
                gt.status = "ACTIVE"
                gt.current_camera_id = camera_id
                gt.current_bytetrack_id = bytetrack_id
                gt.last_seen_timestamp = ts
                gt.journey_history.append({"camera_id": camera_id, "bytetrack_id": bytetrack_id, "timestamp": ts, "status": "ARRIVED"})
            
            logger.info(f"CrossCameraTracker: Matched vehicle arrival at {camera_id} with Global ID {global_id}")
            return global_id, matched_trans
        else:
            # Create new global track if unmatched
            global_id = self.generate_global_id()
            gt = GlobalVehicleTrack(
                global_vehicle_id=global_id,
                vehicle_class=vehicle_class,
                current_camera_id=camera_id,
                current_bytetrack_id=bytetrack_id,
                direction_of_travel=direction_of_travel,
                first_seen_timestamp=ts,
                last_seen_timestamp=ts,
                journey_history=[{"camera_id": camera_id, "bytetrack_id": bytetrack_id, "timestamp": ts, "status": "ARRIVED"}],
                status="ACTIVE"
            )
            self.global_tracks[global_id] = gt
            return global_id, None

    def check_blind_spots(self, current_timestamp: Optional[float] = None, timeout_threshold_sec: float = BLIND_SPOT_TIMEOUT_SEC) -> List[MissingVehicleEvent]:
        """
        Blind Spot Intelligence:
        Checks in-transit vehicles. If current_timestamp > expected_arrival_time + threshold,
        generates Potential Missing Vehicle Event (sent to IIE, NOT classified as accident).
        """
        now = current_timestamp or time.time()
        new_missing_events = []

        for trans_id, trans in list(self.active_transitions.items()):
            if trans.status == "IN_TRANSIT":
                deadline = trans.expected_arrival_time + timeout_threshold_sec
                if now > deadline:
                    trans.status = "MISSING"
                    delay = now - trans.expected_arrival_time
                    event = MissingVehicleEvent(
                        event_id=f"MISSING-{trans.global_vehicle_id}",
                        global_vehicle_id=trans.global_vehicle_id,
                        vehicle_class=trans.vehicle_class,
                        origin_camera_id=trans.origin_camera_id,
                        expected_camera_id=trans.target_camera_id,
                        last_seen_timestamp=time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime(trans.exit_timestamp)),
                        delay_duration_sec=delay,
                        confidence=0.88,
                        message=f"Vehicle {trans.global_vehicle_id} overdue by {delay:.1f}s between {trans.origin_camera_id} and {trans.target_camera_id}"
                    )
                    self.missing_vehicle_events.append(event)
                    new_missing_events.append(event)

                    gt = self.global_tracks.get(trans.global_vehicle_id)
                    if gt:
                        gt.status = "MISSING"

                    logger.warning(f"CrossCameraTracker BLIND SPOT ALERT: {event.message}")

        return new_missing_events

    def get_global_track(self, global_vehicle_id: str) -> Optional[GlobalVehicleTrack]:
        return self.global_tracks.get(global_vehicle_id)

    def get_all_global_tracks(self) -> List[GlobalVehicleTrack]:
        return list(self.global_tracks.values())

# Singleton instance
cross_camera_tracker = CrossCameraTrackingEngine()
