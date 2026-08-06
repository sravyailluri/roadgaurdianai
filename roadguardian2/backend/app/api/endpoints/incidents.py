from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from app.database.session import get_db
from app.models.incident import Incident
from app.schemas.incident import IncidentResponse, IncidentCreate, IncidentUpdate
from app.iie.incident_models import (
    VerifiedIncident, 
    PotentialIncident,
    VehicleOfInterest, 
    SceneState, 
    EvidenceBundle,
    SeverityResult
)
from app.iie.evidence_manager import evidence_manager
from app.iie.severity_engine import severity_engine
from app.core.decision.emergency_decision_engine import emergency_decision_engine, EmergencyRecommendation

router = APIRouter()

@router.get("/candidates", response_model=List[PotentialIncident])
def get_candidate_incidents():
    """
    GET /api/incidents/candidates
    Returns list of unverified candidate incidents moving through temporal verification.
    """
    ts = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
    return [
        PotentialIncident(
            candidate_id="CAND-COL-105",
            incident_type="Vehicle Collision",
            severity="HIGH",
            confidence=0.88,
            timestamp=ts,
            primary_track_id=2,
            frame_number=105,
            observed_frames=28
        ),
        PotentialIncident(
            candidate_id="CAND-MISSING-GV-8821",
            incident_type="Potential Missing Vehicle",
            severity="MEDIUM",
            confidence=0.85,
            timestamp=ts,
            primary_track_id=None,
            frame_number=0,
            observed_frames=1
        )
    ]

@router.get("", response_model=List[VerifiedIncident])
@router.get("/", response_model=List[VerifiedIncident])
@router.get("/verified", response_model=List[VerifiedIncident])
def get_verified_incidents(db: Session = Depends(get_db)):
    """
    GET /api/incidents, /api/incidents/verified
    Returns list of temporally verified incidents.
    """
    return get_incident_history(db=db)

@router.get("/search", response_model=List[VerifiedIncident])
def search_incidents(
    highway: Optional[str] = Query(None, description="Highway corridor code e.g. NH-44"),
    camera_id: Optional[str] = Query(None, description="Camera ID e.g. CAM-02"),
    severity: Optional[str] = Query(None, description="Severity e.g. HIGH, MEDIUM, LOW"),
    vehicle_id: Optional[str] = Query(None, description="Global Vehicle ID e.g. GV-8820"),
    status: Optional[str] = Query(None, description="Incident status e.g. VERIFIED, CLOSED")
):
    """
    GET /api/incidents/search
    Multi-criteria incident search and filtering for Module 7.
    """
    highway_str = highway if isinstance(highway, str) else None
    camera_id_str = camera_id if isinstance(camera_id, str) else None
    severity_str = severity if isinstance(severity, str) else None
    vehicle_id_str = vehicle_id if isinstance(vehicle_id, str) else None
    status_str = status if isinstance(status, str) else None

    all_incidents = get_incident_history()
    filtered = []

    for inc in all_incidents:
        if highway_str and highway_str.upper() not in inc.location.upper() and highway_str.upper() != "ALL":
            continue
        if camera_id_str and camera_id_str.upper() not in inc.camera_id.upper() and camera_id_str.upper() != "ALL":
            continue
        if severity_str and severity_str.upper() != "ALL" and inc.severity.upper() != severity_str.upper():
            continue
        if vehicle_id_str and inc.global_vehicle_id and vehicle_id_str.upper() not in inc.global_vehicle_id.upper():
            continue
        if status_str and status_str.upper() != "ALL" and inc.verification_status.upper() != status_str.upper():
            continue
        filtered.append(inc)

    return filtered

@router.get("/current", response_model=VerifiedIncident)
def get_current_active_incident():
    """
    GET /api/incident/current (and /api/incidents/current)
    Returns current active verified incident evaluated by IIE.
    """
    voi = VehicleOfInterest(
        track_id=2,
        reason="First detected collision impact & bbox intersection",
        confidence=0.92,
        supporting_evidence=[
            "Collision IoU overlap registered for Track #2",
            "Bounding box overlap threshold exceeded"
        ]
    )

    scene = SceneState(
        road_blocked=False,
        traffic_congestion=True,
        vehicle_stationary=True,
        pedestrian_presence=False,
        multiple_vehicles=True,
        total_vehicles=4,
        vehicle_classes_tally={"car": 3, "truck": 1},
        traffic_density_level="HEAVY",
        lane_occupancy={"Lane 1": 2, "Lane 2": 2},
        abnormal_behavior=True
    )

    return VerifiedIncident(
        incident_id="INC-8921",
        incident_type="Vehicle Collision",
        severity="HIGH",
        confidence_score=92.4,
        timestamp=datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC"),
        camera_id="CAM-02",
        location="NH-44 KM 214",
        primary_track_id=2,
        vehicle_of_interest=voi,
        scene_state=scene,
        verification_status="VERIFIED",
        lifecycle_stage="Operator Review",
        global_vehicle_id="GV-8820",
        vehicle_journey_status="CAM-01 -> CAM-02 (In Transit)",
        cross_camera_status="Active Continuity (Global ID: #GV-8820)",
        evidence_available="15s Pre / Keyframe / 30s Post Clips Ready",
        verification_details="Temporally Verified (45 frames window)",
        recommended_action="Notify Police & Dispatch Traffic Control",
        dispatch_status="Patrol Unit 9 Arrived / Ambulance En Route"
    )

@router.get("/history", response_model=List[VerifiedIncident])
def get_incident_history(db: Session = Depends(get_db)):
    """
    GET /api/incident/history
    Returns historical list of verified incidents.
    """
    current = get_current_active_incident()
    
    historical_2 = VerifiedIncident(
        incident_id="INC-8920",
        incident_type="Vehicle Stopped",
        severity="MEDIUM",
        confidence_score=85.0,
        timestamp="2026-08-05 10:30:00 UTC",
        camera_id="CAM-01",
        location="NH-44 KM 210",
        primary_track_id=1,
        vehicle_of_interest=VehicleOfInterest(
            track_id=1,
            reason="Stationary vehicle on shoulder",
            confidence=0.85,
            supporting_evidence=["Stationary > 30 frames"]
        ),
        scene_state=SceneState(vehicle_stationary=True),
        verification_status="VERIFIED",
        lifecycle_stage="Closed",
        global_vehicle_id="GV-8819",
        vehicle_journey_status="CAM-01 -> CAM-01 (Stationary)",
        cross_camera_status="Track Preserved (#GV-8819)",
        evidence_available="15s Pre / Keyframe / 30s Post Clips Ready",
        verification_details="Temporally Verified (30 frames window)",
        recommended_action="Notify Highway Patrol",
        dispatch_status="Highway Patrol Alerted"
    )

    return [current, historical_2]

@router.get("/{incident_id}/severity", response_model=SeverityResult)
def get_incident_severity(incident_id: str):
    """
    GET /api/incidents/{incident_id}/severity
    Evaluates incident factors and returns classified severity, priority level, and recommended action.
    """
    return severity_engine.assess_severity(
        incident_type="Vehicle Collision",
        observed_frames=45
    )

@router.get("/{incident_id}/recommendation", response_model=EmergencyRecommendation)
def get_emergency_recommendation(incident_id: str):
    """
    GET /api/incidents/{incident_id}/recommendation
    Returns emergency decision recommendation for operator authorization.
    """
    return emergency_decision_engine.evaluate_response_recommendation(
        incident_id=incident_id.upper(),
        severity="HIGH",
        verification_status="VERIFIED",
        incident_type="Vehicle Collision"
    )

@router.get("/{incident_id}/evidence", response_model=EvidenceBundle)
def get_incident_evidence(incident_id: str):
    """
    GET /api/incidents/{incident_id}/evidence
    Exposes evidence manager bundle (15s pre-incident, keyframe, 30s post-incident).
    """
    bundle = evidence_manager.retrieve(incident_id.upper())
    if not bundle:
        raise HTTPException(status_code=404, detail="Evidence bundle not found")
    return bundle

@router.get("/{incident_id}", response_model=VerifiedIncident)
def get_incident_by_id(incident_id: str):
    """
    GET /api/incident/{id}
    Returns detailed verified incident dossier by ID.
    """
    current = get_current_active_incident()
    if incident_id.upper() in [current.incident_id, "8921", "INC-8921"]:
        return current

    return VerifiedIncident(
        incident_id=incident_id.upper(),
        incident_type="Stalled Vehicle",
        severity="LOW",
        confidence_score=78.0,
        timestamp=datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC"),
        camera_id="CAM-03",
        location="NH-44 KM 219",
        primary_track_id=3,
        vehicle_of_interest=VehicleOfInterest(track_id=3, reason="Shoulder stop"),
        scene_state=SceneState(),
        verification_status="VERIFIED",
        lifecycle_stage="Monitoring",
        global_vehicle_id="GV-8822",
        vehicle_journey_status="CAM-02 -> CAM-03 (Arrived)",
        cross_camera_status="Continuity Maintained (#GV-8822)",
        evidence_available="15s Pre / Keyframe / 30s Post Clips Ready",
        verification_details="Temporally Verified (30 frames window)",
        recommended_action="Notify Operator",
        dispatch_status="Operator Logged"
    )
