import logging
from typing import Dict
from app.core.tracking.tracking_models import TrackingResult
from app.iie.incident_models import SceneState
from app.iie.config import (
    ROAD_BLOCKAGE_VEHICLE_COUNT, 
    CONGESTION_VEHICLE_COUNT
)

logger = logging.getLogger("RoadGuardian.IIE.SceneUnderstanding")

class SceneUnderstandingEngine:
    """
    Module 1: Scene Understanding Service for RoadGuardian AI Phase 5.
    Analyzes the overall road scene instead of individual detections:
    - Number of vehicles
    - Vehicle classes tally
    - Road blockage
    - Traffic density
    - Lane occupancy
    - Pedestrian presence
    - Stationary vehicles
    Returns a structured SceneState object.
    """
    @staticmethod
    def analyze_scene(tracking_result: TrackingResult) -> SceneState:
        active_tracks = tracking_result.active_tracks
        stationary_cnt = tracking_result.stationary_count
        vehicle_cnt = tracking_result.tracked_vehicles_count
        person_cnt = tracking_result.tracked_persons_count

        # Compute lane occupancy tally & vehicle class tally
        lane_map: Dict[str, int] = {}
        class_tally: Dict[str, int] = {}

        for trk in active_tracks:
            lane = trk.lane or "Lane 1"
            lane_map[lane] = lane_map.get(lane, 0) + 1

            cls_name = getattr(trk, "object_class", "car") or "car"
            class_tally[cls_name] = class_tally.get(cls_name, 0) + 1

        is_road_blocked = stationary_cnt >= ROAD_BLOCKAGE_VEHICLE_COUNT
        is_congestion = vehicle_cnt >= CONGESTION_VEHICLE_COUNT
        has_stationary = stationary_cnt > 0
        has_pedestrians = person_cnt > 0
        has_multiple_vehicles = vehicle_cnt > 1

        # Determine traffic density level
        if is_congestion or vehicle_cnt > 6:
            density = "CONGESTED"
        elif vehicle_cnt >= 4:
            density = "HEAVY"
        elif vehicle_cnt >= 2:
            density = "MODERATE"
        else:
            density = "LOW"

        abnormal = is_road_blocked or has_pedestrians or (has_stationary and is_congestion)

        return SceneState(
            road_blocked=is_road_blocked,
            traffic_congestion=is_congestion,
            vehicle_stationary=has_stationary,
            pedestrian_presence=has_pedestrians,
            multiple_vehicles=has_multiple_vehicles,
            total_vehicles=vehicle_cnt,
            vehicle_classes_tally=class_tally,
            traffic_density_level=density,
            lane_occupancy=lane_map,
            abnormal_behavior=abnormal
        )
