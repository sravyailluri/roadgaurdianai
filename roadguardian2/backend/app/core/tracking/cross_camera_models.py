from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any
from datetime import datetime

class CameraNode(BaseModel):
    camera_id: str
    location_name: str
    km_marker: float
    adjacent_camera_ids: List[str] = []

class CameraTopology(BaseModel):
    nodes: Dict[str, CameraNode] = {}
    distance_km: Dict[str, float] = {}  # e.g., "CAM-01->CAM-02": 4.0 km

class VehicleTransition(BaseModel):
    global_vehicle_id: str
    vehicle_class: str
    origin_camera_id: str
    target_camera_id: str
    exit_timestamp: float  # Unix timestamp
    exit_bytetrack_id: int
    direction_of_travel: str  # "NORTHBOUND" / "SOUTHBOUND" / "EASTBOUND" / "WESTBOUND"
    estimated_travel_time_sec: float
    expected_arrival_time: float  # Unix timestamp
    status: str = "IN_TRANSIT"  # IN_TRANSIT, ARRIVED, MISSING, EXPIRED

class GlobalVehicleTrack(BaseModel):
    global_vehicle_id: str
    vehicle_class: str
    current_camera_id: Optional[str] = None
    current_bytetrack_id: Optional[int] = None
    direction_of_travel: str = "NORTHBOUND"
    first_seen_timestamp: float
    last_seen_timestamp: float
    journey_history: List[Dict[str, Any]] = [] # [{"camera_id": "CAM-01", "bytetrack_id": 1, "timestamp": ...}]
    status: str = "ACTIVE" # ACTIVE, IN_TRANSIT, MISSING

class MissingVehicleEvent(BaseModel):
    event_id: str
    global_vehicle_id: str
    vehicle_class: str
    origin_camera_id: str
    expected_camera_id: str
    last_seen_timestamp: str
    delay_duration_sec: float
    confidence: float = 0.85
    message: str = "Vehicle failed to appear at adjacent camera within expected travel window."
