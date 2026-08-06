from fastapi import APIRouter, Depends, Query, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
import time
from app.database.session import get_db
from app.models.vehicle import Vehicle
from app.schemas.vehicle import VehicleResponse
from app.core.tracking.cross_camera_tracker import cross_camera_tracker
from app.core.tracking.cross_camera_models import GlobalVehicleTrack, VehicleTransition, MissingVehicleEvent
from pydantic import BaseModel

router = APIRouter()

class VehicleExitPayload(BaseModel):
    camera_id: str = "CAM-01"
    bytetrack_id: int = 12
    vehicle_class: str = "car"
    direction_of_travel: str = "NORTHBOUND"

class VehicleEntryPayload(BaseModel):
    camera_id: str = "CAM-02"
    bytetrack_id: int = 8
    vehicle_class: str = "car"
    direction_of_travel: str = "NORTHBOUND"

@router.get("", response_model=List[VehicleResponse])
def get_vehicles(db: Session = Depends(get_db)):
    try:
        return db.query(Vehicle).order_by(Vehicle.entry_time.desc()).all()
    except Exception:
        return []

@router.get("/cross-camera", response_model=List[GlobalVehicleTrack])
def get_cross_camera_vehicles():
    """
    GET /api/vehicles/cross-camera
    Returns all global vehicle tracks maintained across adjacent CCTV cameras.
    """
    return cross_camera_tracker.get_all_global_tracks()

@router.get("/cross-camera/blind-spots", response_model=List[MissingVehicleEvent])
def get_blind_spot_events(timeout_sec: float = Query(60.0)):
    """
    GET /api/vehicles/cross-camera/blind-spots
    Runs blind spot kinematics check for in-transit vehicles and returns overdue events.
    """
    return cross_camera_tracker.check_blind_spots(timeout_threshold_sec=timeout_sec)

@router.post("/cross-camera/exit", response_model=Dict[str, Any])
def register_exit(payload: VehicleExitPayload):
    """
    POST /api/vehicles/cross-camera/exit
    Registers vehicle exit at camera and calculates target arrival prediction.
    """
    trans = cross_camera_tracker.register_vehicle_exit(
        camera_id=payload.camera_id,
        bytetrack_id=payload.bytetrack_id,
        vehicle_class=payload.vehicle_class,
        direction_of_travel=payload.direction_of_travel
    )
    return {
        "status": "success",
        "message": f"Vehicle exit registered at {payload.camera_id}. Assigned Global ID: {trans.global_vehicle_id}",
        "transition": trans
    }

@router.post("/cross-camera/entry", response_model=Dict[str, Any])
def register_entry(payload: VehicleEntryPayload):
    """
    POST /api/vehicles/cross-camera/entry
    Registers vehicle arrival at camera and matches global ID continuity.
    """
    global_id, trans = cross_camera_tracker.register_vehicle_entry(
        camera_id=payload.camera_id,
        bytetrack_id=payload.bytetrack_id,
        vehicle_class=payload.vehicle_class,
        direction_of_travel=payload.direction_of_travel
    )
    return {
        "status": "success",
        "matched_global_vehicle_id": global_id,
        "message": f"Vehicle entry recorded at {payload.camera_id}. Global ID continuity: {global_id}",
        "transition": trans
    }

@router.post("/cross-camera/simulate", response_model=Dict[str, Any])
def simulate_cross_camera_tracking():
    """
    POST /api/vehicles/cross-camera/simulate
    Simulates a full cross-camera journey (CAM-01 exit -> CAM-02 entry -> CAM-03 check).
    """
    now = time.time()
    
    # 1. Exit CAM-01
    t1 = cross_camera_tracker.register_vehicle_exit(
        camera_id="CAM-01",
        bytetrack_id=15,
        vehicle_class="car",
        direction_of_travel="NORTHBOUND",
        exit_timestamp=now - 200
    )
    
    # 2. Arrive CAM-02 with matching global ID
    g_id, t2 = cross_camera_tracker.register_vehicle_entry(
        camera_id="CAM-02",
        bytetrack_id=7,
        vehicle_class="car",
        direction_of_travel="NORTHBOUND",
        entry_timestamp=now - 20
    )

    # 3. Simulate another vehicle overdue in blind spot between CAM-02 and CAM-03
    overdue_t = cross_camera_tracker.register_vehicle_exit(
        camera_id="CAM-02",
        bytetrack_id=44,
        vehicle_class="truck",
        direction_of_travel="NORTHBOUND",
        exit_timestamp=now - 450 # 450 seconds ago, expected in ~200s
    )

    # Run blind spot detection
    missing_events = cross_camera_tracker.check_blind_spots(current_timestamp=now, timeout_threshold_sec=30.0)

    return {
        "status": "success",
        "message": "Cross-camera simulation executed successfully!",
        "matched_global_id": g_id,
        "active_global_tracks_count": len(cross_camera_tracker.get_all_global_tracks()),
        "missing_vehicle_alerts": [e.dict() for e in missing_events],
        "all_tracks": [t.dict() for t in cross_camera_tracker.get_all_global_tracks()]
    }
