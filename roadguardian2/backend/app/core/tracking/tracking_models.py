from pydantic import BaseModel
from typing import List, Tuple, Optional, Dict, Any
from enum import Enum
from app.schemas.detection import BoundingBox, ObjectCount

class TrackState(str, Enum):
    NEW = "NEW"
    MOVING = "MOVING"
    STATIONARY = "STATIONARY"
    LOST = "LOST"
    EXITED = "EXITED"

class TrajectoryPoint(BaseModel):
    x: int
    y: int
    timestamp: str
    frame_number: int

class TrackedObject(BaseModel):
    track_id: int
    object_class: str
    confidence: float
    bbox: BoundingBox
    current_position: Tuple[int, int]
    previous_position: Tuple[int, int]
    velocity: float
    trajectory: List[TrajectoryPoint]
    frame_count: int
    timestamp: str
    time_alive: float
    state: TrackState
    lane: str
    lane_changed: bool = False
    
    # Future multimodal metadata support
    collision_metadata: Optional[Dict[str, Any]] = None
    audio_metadata: Optional[Dict[str, Any]] = None

class EntryExitEvent(BaseModel):
    event_type: str  # ENTRY_EVENT or EXIT_EVENT
    track_id: int
    object_class: str
    timestamp: str
    frame_number: int
    lane: str

class TrackingResult(BaseModel):
    frame_number: int
    timestamp: str
    active_tracks: List[TrackedObject]
    events: List[EntryExitEvent]
    statistics: ObjectCount
    tracked_vehicles_count: int
    tracked_persons_count: int
    stationary_count: int
    
    # Multimodal status flags
    multimodal_fusion_active: bool = True
    sensor_sync_latency_ms: float = 4.2
