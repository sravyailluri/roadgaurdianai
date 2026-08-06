import logging
from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

logger = logging.getLogger("RoadGuardian.DecisionEngine")

class EmergencyRecommendation(BaseModel):
    incident_id: str
    severity: str
    verification_status: str
    recommended_actions: List[str]
    authorized_services: List[str]
    operator_override_allowed: bool = True
    summary: str

class EmergencyDecisionEngine:
    """
    Module 7: Emergency Decision Engine for RoadGuardian AI Phase 5.
    Recommends emergency response protocols based on Incident Severity & Verification Status.
    This is a recommendation engine: the operator always remains in control.
    """
    @staticmethod
    def evaluate_response_recommendation(
        incident_id: str,
        severity: str,
        verification_status: str = "VERIFIED",
        incident_type: str = "Vehicle Collision"
    ) -> EmergencyRecommendation:
        sev_upper = severity.upper()

        if sev_upper == "CRITICAL":
            actions = [
                "Dispatch 108 Emergency Ambulance",
                "Notify Highway Police Control",
                "Deploy NHAI Highway Patrol Unit",
                "Broadcast Emergency Alert to Control Room",
                "Activate Variable Message Signs (VMS) Warning"
            ]
            services = ["AMBULANCE", "POLICE", "HIGHWAY_PATROL", "CONTROL_ROOM", "TRAFFIC_CONTROL"]
            summary = "CRITICAL INCIDENT: Immediate multi-agency dispatch recommended."

        elif sev_upper == "HIGH":
            actions = [
                "Notify Highway Police Control",
                "Deploy Traffic Control & Recovery Crane",
                "Alert Nearby Highway Patrol Unit"
            ]
            services = ["POLICE", "TRAFFIC_CONTROL", "HIGHWAY_PATROL"]
            summary = "HIGH SEVERITY: Police notification and traffic control recommended."

        elif sev_upper == "MEDIUM":
            actions = [
                "Notify NHAI Highway Patrol Unit",
                "Monitor CCTV Feed for Escalation"
            ]
            services = ["HIGHWAY_PATROL"]
            summary = "MEDIUM SEVERITY: Highway patrol notification recommended."

        else: # LOW
            actions = [
                "Notify Desk Operator",
                "Log Incident Event"
            ]
            services = ["OPERATOR"]
            summary = "LOW SEVERITY: Desk operator notification recommended."

        recommendation = EmergencyRecommendation(
            incident_id=incident_id,
            severity=sev_upper,
            verification_status=verification_status,
            recommended_actions=actions,
            authorized_services=services,
            operator_override_allowed=True,
            summary=summary
        )
        logger.info(f"EmergencyDecisionEngine: Issued recommendation for {incident_id} ({sev_upper})")
        return recommendation

# Singleton instance
emergency_decision_engine = EmergencyDecisionEngine()
