from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime
from app.database.session import get_db
from app.models.camera import Camera
from app.schemas.camera import CameraResponse, CameraCreate

router = APIRouter()

class CameraManagementItem(BaseModel):
    camera_id: str
    camera_name: str
    highway_code: str
    location_marker: str
    status: str  # ONLINE, OFFLINE, MAINTENANCE
    last_active: str
    edge_node_ip: str
    fps: float = 30.0
    latency_ms: float = 3.8
    health_score: float = 98.5

@router.get("/management", response_model=List[CameraManagementItem])
def get_camera_management_list():
    """
    GET /api/cameras/management
    Returns camera management list with road location, health monitoring status, and edge node IPs.
    """
    ts = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
    return [
        CameraManagementItem(
            camera_id="CAM-01",
            camera_name="CAM-01 NH-44 Sector 1",
            highway_code="NH-44",
            location_marker="NH-44 KM 210.0 (Northbound)",
            status="ONLINE",
            last_active=ts,
            edge_node_ip="10.14.2.101",
            fps=30.0,
            latency_ms=3.4,
            health_score=99.2
        ),
        CameraManagementItem(
            camera_id="CAM-02",
            camera_name="CAM-02 NH-44 Sector 2 (Active Incident)",
            highway_code="NH-44",
            location_marker="NH-44 KM 214.0 (Northbound)",
            status="ONLINE",
            last_active=ts,
            edge_node_ip="10.14.2.102",
            fps=30.0,
            latency_ms=4.1,
            health_score=98.0
        ),
        CameraManagementItem(
            camera_id="CAM-03",
            camera_name="CAM-03 NH-44 Sector 3",
            highway_code="NH-44",
            location_marker="NH-44 KM 219.0 (Northbound)",
            status="ONLINE",
            last_active=ts,
            edge_node_ip="10.14.2.103",
            fps=30.0,
            latency_ms=3.6,
            health_score=99.0
        ),
        CameraManagementItem(
            camera_id="CAM-04",
            camera_name="CAM-04 NH-48 Express Sector 1",
            highway_code="NH-48",
            location_marker="NH-48 KM 45.0 (Southbound)",
            status="MAINTENANCE",
            last_active="2026-08-05 08:30:00 UTC",
            edge_node_ip="10.14.3.104",
            fps=0.0,
            latency_ms=0.0,
            health_score=70.0
        )
    ]

@router.get("", response_model=List[CameraResponse])
def get_cameras(db: Session = Depends(get_db)):
    return db.query(Camera).all()

@router.post("", response_model=CameraResponse)
def create_camera(camera: CameraCreate, db: Session = Depends(get_db)):
    db_cam = Camera(
        camera_name=camera.camera_name,
        location=camera.location,
        latitude=camera.latitude,
        longitude=camera.longitude,
        status=camera.status,
        stream_url=camera.stream_url
    )
    db.add(db_cam)
    db.commit()
    db.refresh(db_cam)
    return db_cam
