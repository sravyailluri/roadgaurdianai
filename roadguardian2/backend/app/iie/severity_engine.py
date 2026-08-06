import logging
from typing import List, Optional
from app.iie.incident_models import SceneState, CollisionResult, SeverityResult

logger = logging.getLogger("RoadGuardian.IIE.SeverityAssessment")

class SeverityAssessmentEngine:
    """
    Module 5: Severity Assessment Engine for RoadGuardian AI Phase 5.
    Automatically classifies incident severity levels:
    - LOW (Priority 4): Single stopped vehicle, shoulder stop, minor congestion.
    - MEDIUM (Priority 3): Multiple stopped vehicles, moderate blockage, missing vehicle in blind spot.
    - HIGH (Priority 2): Collision detected, major lane blockage, pedestrian hazard.
    - CRITICAL (Priority 1): Multi-vehicle crash, fire/smoke hazard, total road blockage.
    """
    @staticmethod
    def assess_severity(
        incident_type: str,
        scene_state: Optional[SceneState] = None,
        collision_result: Optional[CollisionResult] = None,
        has_fire_smoke: bool = False,
        observed_frames: int = 1
    ) -> SeverityResult:
        factors: List[str] = []
        score = 0

        # Collision factor
        if collision_result and collision_result.has_collision_risk:
            score += 40
            factors.append("Active vehicle collision detected")
            if collision_result.impact_probability > 0.8:
                score += 20
                factors.append("High probability kinetic impact (>80%)")

        # Incident type weights
        inc_type_upper = incident_type.upper()
        if "FIRE" in inc_type_upper or "SMOKE" in inc_type_upper or has_fire_smoke:
            score += 50
            factors.append("Fire or smoke hazard present")
        elif "COLLISION" in inc_type_upper or "OVERTURNED" in inc_type_upper:
            score += 40
            factors.append("Vehicle collision or rollover")
        elif "MISSING" in inc_type_upper:
            score += 25
            factors.append("Blind spot overdue vehicle alert")
        elif "STOPPED" in inc_type_upper or "STATIONARY" in inc_type_upper:
            score += 15
            factors.append("Stationary vehicle hazard on highway")

        # Scene factors
        if scene_state:
            if scene_state.road_blocked:
                score += 30
                factors.append("Total road blockage detected")
            if scene_state.pedestrian_presence:
                score += 25
                factors.append("Pedestrian detected on highway corridor")
            if scene_state.total_vehicles >= 5:
                score += 15
                factors.append(f"High vehicle volume ({scene_state.total_vehicles} vehicles)")

        # Persistence duration factor
        if observed_frames > 30:
            score += 15
            factors.append(f"Persistent hazard ({observed_frames} frames)")

        # Classify Severity Level & Priority (1 = Critical, 4 = Low)
        if score >= 75:
            severity = "CRITICAL"
            priority = 1
            rec_action = "Dispatch Ambulance, Notify Police, Notify Highway Patrol & Alert Control Room"
        elif score >= 50:
            severity = "HIGH"
            priority = 2
            rec_action = "Notify Police & Dispatch Traffic Control"
        elif score >= 25:
            severity = "MEDIUM"
            priority = 3
            rec_action = "Notify Highway Patrol"
        else:
            severity = "LOW"
            priority = 4
            rec_action = "Notify Operator"

        result = SeverityResult(
            severity=severity,
            priority_level=priority,
            recommended_action=rec_action,
            contributing_factors=factors
        )
        logger.info(f"Severity Assessment: Classified '{incident_type}' as {severity} (Priority {priority})")
        return result

# Singleton instance
severity_engine = SeverityAssessmentEngine()
