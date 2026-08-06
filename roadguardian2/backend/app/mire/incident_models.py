from pydantic import BaseModel
from typing import List, Optional, Tuple, Dict

class CollisionResult(BaseModel):
    has_collision_risk: bool = False
    impact_probability: float = 0.0
    colliding_tracks: List[int] = []
    time_to_impact_sec: Optional[float] = None
    impact_location: Optional[Tuple[int, int]] = None

class VehicleOfInterestResult(BaseModel):
    track_id: Optional[int] = None
    reason: Optional[str] = None
    confidence: float = 0.0
    evidence_frames: List[int] = []

class SceneSummary(BaseModel):
    congestion_level: str = "NORMAL"  # NORMAL, MODERATE, SEVERE
    blockage_detected: bool = False
    pedestrian_on_road: bool = False
    stopped_vehicles_count: int = 0
    abnormal_behavior_detected: bool = False

class IncidentCandidate(BaseModel):
    candidate_id: str
    incident_type: str
    severity: str
    confidence: float
    timestamp: str
    primary_track_id: Optional[int] = None

class EvidencePackage(BaseModel):
    incident_id: str
    pre_incident_frames: List[str] = []
    key_frame: str = ""
    post_incident_frames: List[str] = []
    audio_clip_path: Optional[str] = None
