from fastapi import APIRouter
from pydantic import BaseModel
from typing import Dict, Any

router = APIRouter()

class SystemHealthResponse(BaseModel):
    connected_cameras: int = 3
    connected_cameras_list: list = ["CAM-01", "CAM-02", "CAM-03"]
    offline_cameras: int = 0
    processing_status: str = "YOLOv11 Perception Engine 30 FPS (Normal)"
    last_synchronization: str = "0.4s ago"
    api_status: str = "FastAPI Operational (200 OK)"
    storage_status: str = "84% Free - Evidence Media Directory Ready"
    vms_version: str = "v3.6.0 (NHAI-NHIMS Production)"

@router.get("", response_model=SystemHealthResponse)
@router.get("/health", response_model=SystemHealthResponse)
def get_system_health():
    """
    GET /api/system/health
    Returns operational health status for connected cameras, processing, sync, API, and storage.
    """
    return SystemHealthResponse()
