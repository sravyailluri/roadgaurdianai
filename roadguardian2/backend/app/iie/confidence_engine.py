import logging
from typing import Dict, List
from app.iie.incident_models import SceneState, CollisionResult, ConfidenceResult
from app.iie.config import (
    WEIGHT_COLLISION, 
    WEIGHT_VEHICLE_STATIONARY, 
    WEIGHT_ROAD_BLOCKED, 
    WEIGHT_MULTIPLE_VEHICLES, 
    WEIGHT_TRAJECTORY_CONFLICT, 
    WEIGHT_AUDIO_EVENT
)

logger = logging.getLogger("RoadGuardian.IIE.ConfidenceEngine")

class ConfidenceEngine:
    """
    Weighted Confidence Scoring Engine for verified incidents.
    Calculates total score with textual breakdown explaining every factor.
    """
    @staticmethod
    def calculate_confidence(
        scene_state: SceneState, 
        collision_result: CollisionResult, 
        has_audio_event: bool = False
    ) -> ConfidenceResult:
        total_score = 0.0
        breakdown: Dict[str, float] = {}
        explanations: List[str] = []

        # 1. Collision Score (+30)
        if collision_result.has_collision_risk:
            score = WEIGHT_COLLISION * collision_result.impact_probability
            breakdown["Collision Impact Risk"] = score
            total_score += score
            explanations.append(f"Collision impact risk detected: +{score:.1f} pts")

        # 2. Vehicle Stationary Score (+20)
        if scene_state.vehicle_stationary:
            score = WEIGHT_VEHICLE_STATIONARY
            breakdown["Vehicle Stationary"] = score
            total_score += score
            explanations.append(f"Stationary vehicle hazard on carriageway: +{score:.1f} pts")

        # 3. Road Blocked Score (+20)
        if scene_state.road_blocked:
            score = WEIGHT_ROAD_BLOCKED
            breakdown["Road Blockage"] = score
            total_score += score
            explanations.append(f"Carriageway blockage (multiple stopped tracks): +{score:.1f} pts")

        # 4. Multiple Vehicles (+10)
        if scene_state.multiple_vehicles:
            score = WEIGHT_MULTIPLE_VEHICLES
            breakdown["Multiple Vehicles Present"] = score
            total_score += score
            explanations.append(f"Multiple vehicles interacting in corridor: +{score:.1f} pts")

        # 5. Trajectory Conflict (+10)
        if scene_state.abnormal_behavior or collision_result.has_collision_risk:
            score = WEIGHT_TRAJECTORY_CONFLICT
            breakdown["Trajectory Conflict"] = score
            total_score += score
            explanations.append(f"Abnormal trajectory vector conflict: +{score:.1f} pts")

        # 6. Audio Event (+10)
        if has_audio_event:
            score = WEIGHT_AUDIO_EVENT
            breakdown["Acoustic Event"] = score
            total_score += score
            explanations.append(f"Critical acoustic event correlated: +{score:.1f} pts")

        capped_score = min(100.0, max(0.0, total_score))

        return ConfidenceResult(
            total_confidence_score=capped_score,
            score_breakdown=breakdown,
            explanation=explanations
        )
