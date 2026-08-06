from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any

router = APIRouter()

class HighwayCorridor(BaseModel):
    highway_id: str
    highway_name: str
    code: str
    start_point: str
    end_point: str
    total_distance_km: float
    total_cameras: int
    active_incidents: int
    assigned_operators: int
    status: str = "OPERATIONAL"

@router.get("", response_model=List[HighwayCorridor])
def get_highways():
    """
    GET /api/highways
    Returns list of National Highway corridors managed by RoadGuardian AI.
    """
    return [
        HighwayCorridor(
            highway_id="HW-44",
            highway_name="National Highway 44 (NH-44)",
            code="NH-44",
            start_point="Srinagar, Jammu & Kashmir",
            end_point="Kanyakumari, Tamil Nadu",
            total_distance_km=3800.0,
            total_cameras=142,
            active_incidents=2,
            assigned_operators=8,
            status="OPERATIONAL"
        ),
        HighwayCorridor(
            highway_id="HW-48",
            highway_name="National Highway 48 (NH-48)",
            code="NH-48",
            start_point="Delhi",
            end_point="Chennai, Tamil Nadu",
            total_distance_km=2807.0,
            total_cameras=98,
            active_incidents=0,
            assigned_operators=5,
            status="OPERATIONAL"
        ),
        HighwayCorridor(
            highway_id="HW-16",
            highway_name="National Highway 16 (NH-16)",
            code="NH-16",
            start_point="Kolkata, West Bengal",
            end_point="Chennai, Tamil Nadu",
            total_distance_km=1711.0,
            total_cameras=64,
            active_incidents=1,
            assigned_operators=4,
            status="OPERATIONAL"
        ),
        HighwayCorridor(
            highway_id="HW-66",
            highway_name="National Highway 66 (NH-66)",
            code="NH-66",
            start_point="Panvel, Maharashtra",
            end_point="Kanyakumari, Tamil Nadu",
            total_distance_km=1608.0,
            total_cameras=52,
            active_incidents=0,
            assigned_operators=3,
            status="OPERATIONAL"
        )
    ]
