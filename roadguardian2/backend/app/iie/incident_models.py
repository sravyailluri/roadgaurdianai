from pydantic import BaseModel, Field
from typing import List, Optional, Tuple, Dict, Any

class SceneState(BaseModel):
    road_blocked: bool = False
    traffic_congestion: bool = False
    vehicle_stationary: bool = False
    pedestrian_presence: bool = False
    multiple_vehicles: bool = False
    total_vehicles: int = 0
    vehicle_classes_tally: Dict[str, int] = Field(default_factory=dict)
    traffic_density_level: str = "MODERATE"
    lane_occupancy: Dict[str, int] = Field(default_factory=dict)
    abnormal_behavior: bool = False

class PotentialIncident(BaseModel):
    candidate_id: str
    incident_type: str  # Collision, Vehicle Stopped, Vehicle Overturned, Road Blockage, Blind Spot Missing Vehicle, Smoke Detected, Fire Detected
    severity: str        # HIGH, CRITICAL, MEDIUM, LOW
    confidence: float
    timestamp: str
    primary_track_id: Optional[int] = None
    frame_number: int
    observed_frames: int = 1

class VehicleOfInterest(BaseModel):
    track_id: Optional[int] = None
    reason: str = "NO_VOI_IDENTIFIED"
    confidence: float = 0.0
    supporting_evidence: List[str] = Field(default_factory=list)

class CollisionResult(BaseModel):
    has_collision_risk: bool = False
    impact_probability: float = 0.0
    colliding_tracks: List[int] = Field(default_factory=list)
    time_to_impact_sec: Optional[float] = None
    impact_location: Optional[Tuple[int, int]] = None

class ConfidenceResult(BaseModel):
    total_confidence_score: float
    score_breakdown: Dict[str, float]
    explanation: List[str]

class SeverityResult(BaseModel):
    severity: str  # "LOW", "MEDIUM", "HIGH", "CRITICAL"
    priority_level: int  # 1 (highest) to 4 (lowest)
    recommended_action: str
    contributing_factors: List[str] = Field(default_factory=list)

class EvidenceBundle(BaseModel):
    incident_id: str
    pre_incident_frames: List[str] = Field(default_factory=list)
    key_frame: str = ""
    post_incident_frames: List[str] = Field(default_factory=list)
    metadata: Dict[str, Any] = Field(default_factory=dict)

class VerifiedIncident(BaseModel):
    incident_id: str
    incident_type: str
    severity: str
    confidence_score: float
    timestamp: str
    camera_id: str
    location: str
    primary_track_id: Optional[int] = None
    vehicle_of_interest: Optional[VehicleOfInterest] = None
    scene_state: Optional[SceneState] = None
    verification_status: str = "VERIFIED"
    lifecycle_stage: str = "Operator Review"  # Detected -> Candidate -> Verified -> Operator Review -> Emergency Dispatched -> Monitoring -> Resolved -> Closed
    global_vehicle_id: Optional[str] = "GV-8820"
    vehicle_journey_status: Optional[str] = "CAM-01 -> CAM-02 (In Transit)"
    cross_camera_status: Optional[str] = "Active Continuity (Global ID: #GV-8820)"
    evidence_available: Optional[str] = "15s Pre / Keyframe / 30s Post Clips Ready"
    verification_details: Optional[str] = "Temporally Verified over 45 frames"
    recommended_action: Optional[str] = "Notify Police & Dispatch Traffic Control"
    dispatch_status: Optional[str] = "Patrol Unit 9 Arrived / Ambulance En Route"
    resource_allocations: List[Dict[str, Any]] = Field(default_factory=list)
    detailed_timeline: List[Dict[str, Any]] = Field(default_factory=list)
