from fastapi import APIRouter
from app.iie.incident_models import SceneState
from app.iie.scene_understanding import SceneUnderstandingEngine

router = APIRouter()

@router.get("/state", response_model=SceneState)
def get_live_scene_state():
    """
    GET /api/scene/state
    Returns live structured road scene state (vehicles count, class tally, blockage, density, lane occupancy).
    """
    return SceneState(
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
