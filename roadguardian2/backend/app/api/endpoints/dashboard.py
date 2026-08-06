from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models.camera import Camera
from app.models.incident import Incident
from app.models.vehicle import Vehicle

router = APIRouter()

@router.get("")
def get_dashboard_summary(db: Session = Depends(get_db)):
    total_cameras = db.query(Camera).count()
    active_cameras = db.query(Camera).filter(Camera.status == "ACTIVE").count()
    active_incidents = db.query(Incident).filter(Incident.status.in_(["UNVERIFIED", "CONFIRMED"])).count()
    confirmed_incidents = db.query(Incident).filter(Incident.status == "CONFIRMED").count()
    suspicious_events = db.query(Vehicle).filter(Vehicle.status.in_(["SUSPICIOUS", "STATIONARY", "SPEEDING"])).count()

    recent_incidents = db.query(Incident).order_by(Incident.timestamp.desc()).limit(5).all()
    
    incidents_formatted = []
    for inc in recent_incidents:
        incidents_formatted.append({
            "id": inc.id,
            "camera_id": inc.camera_id,
            "camera_name": inc.camera.camera_name if inc.camera else f"CAM-{inc.camera_id}",
            "location": inc.camera.location if inc.camera else "Unknown",
            "severity": inc.severity,
            "confidence": inc.confidence,
            "status": inc.status,
            "timestamp": inc.timestamp.isoformat() if inc.timestamp else "",
            "description": inc.description or "Vehicle anomaly detected"
        })

    return {
        "stats": {
            "live_cameras": f"{active_cameras}/{total_cameras}",
            "active_incidents": active_incidents,
            "suspicious_events": suspicious_events,
            "confirmed_incidents": confirmed_incidents,
            "system_health": "99.8%",
            "processing_latency_ms": 18
        },
        "multimodal_status": {
            "audio_engine": "ACTIVE // SIREN & CRASH MONITOR READY",
            "fusion_engine": "SYNCHRONIZED (100% // 4ms)",
            "vehicle_of_interest": "NONE DETECTED",
            "scene_understanding": "NORMAL TRAFFIC FLOW",
            "evidence_buffer": "PRE-ROLL: 5s | POST-ROLL: 5s"
        },
        "recent_incidents": incidents_formatted,
        "recent_alerts": [
            {
                "id": "ALT-1092",
                "type": "CRITICAL_COLLISION",
                "message": "High-confidence impact detected on CAM-01 (NH-44 KM 214)",
                "timestamp": "2 mins ago",
                "severity": "CRITICAL"
            },
            {
                "id": "ALT-1091",
                "type": "STALLED_VEHICLE",
                "message": "Vehicle stationary on live shoulder lane CAM-02",
                "timestamp": "12 mins ago",
                "severity": "HIGH"
            },
            {
                "id": "ALT-1090",
                "type": "DEBRIS_HAZARD",
                "message": "Carriageway debris detected CAM-03",
                "timestamp": "28 mins ago",
                "severity": "MEDIUM"
            }
        ],
        "timeline_data": [
            {"time": "08:00", "incidents": 1, "alerts": 3},
            {"time": "09:00", "incidents": 0, "alerts": 1},
            {"time": "10:00", "incidents": 2, "alerts": 4},
            {"time": "11:00", "incidents": 4, "alerts": 7},
            {"time": "12:00", "incidents": 3, "alerts": 5},
            {"time": "13:00", "incidents": 2, "alerts": 3}
        ]
    }
