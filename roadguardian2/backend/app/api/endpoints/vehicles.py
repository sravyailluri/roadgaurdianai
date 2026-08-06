from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database.session import get_db
from app.models.vehicle import Vehicle
from app.schemas.vehicle import VehicleResponse
from app.core.tracking.cross_camera_tracker import cross_camera_tracker
from app.core.tracking.cross_camera_models import GlobalVehicleTrack

router = APIRouter()

@router.get("", response_model=List[VehicleResponse])
def get_vehicles(db: Session = Depends(get_db)):
    return db.query(Vehicle).order_by(Vehicle.entry_time.desc()).all()

@router.get("/cross-camera", response_model=List[GlobalVehicleTrack])
def get_cross_camera_vehicles():
    """
    GET /api/vehicles/cross-camera
    Returns all global vehicle tracks maintained across adjacent CCTV cameras.
    """
    return cross_camera_tracker.get_all_global_tracks()
