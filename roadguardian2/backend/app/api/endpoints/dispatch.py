from fastapi import APIRouter, Body
from typing import Dict, Any, Optional
from pydantic import BaseModel
from app.dispatch.dispatch_manager import dispatch_manager
from app.dispatch.dispatch_models import IncidentDispatchWorkflow
from app.dispatch.twilio_service import twilio_dispatcher

router = APIRouter()

class TwilioSMSRequest(BaseModel):
    incident_id: str = "INC-COL-8921"
    incident_type: str = "Vehicle Collision & Impact Hazard"
    category: str = "Collision"
    severity: str = "CRITICAL"
    location: str = "NH-44 KM 214"
    camera_id: str = "CAM-02"
    vehicles_count: int = 4
    cars_count: int = 3
    trucks_count: int = 1
    buses_count: int = 0
    custom_phone_number: Optional[str] = None
    account_sid: Optional[str] = None
    auth_token: Optional[str] = None
    from_number: Optional[str] = None

@router.get("", response_model=IncidentDispatchWorkflow)
def get_current_dispatch_workflow():
    """
    GET /api/dispatch
    Returns active emergency dispatch workflow status for Police, Ambulance, Hospital, Highway Patrol, and Tow Truck.
    """
    return dispatch_manager.get_mock_dispatch_workflow()

@router.post("/send-sms")
def trigger_twilio_emergency_sms(req: TwilioSMSRequest = Body(...)) -> Dict[str, Any]:
    """
    POST /api/dispatch/send-sms
    Triggers automated Twilio SMS emergency dispatch with targeted station routing:
    - Fire Station Control for Fire hazards
    - Highway Police Control for Medium to Severe incidents
    - 108 Trauma Ambulance Control & Police for Critical Accidents
    Includes exact hazard type and vehicle involvement count.
    """
    return twilio_dispatcher.dispatch_automatic_sms(
        incident_id=req.incident_id,
        incident_type=req.incident_type,
        category=req.category,
        severity=req.severity,
        location=req.location,
        camera_id=req.camera_id,
        vehicles_count=req.vehicles_count,
        cars_count=req.cars_count,
        trucks_count=req.trucks_count,
        buses_count=req.buses_count,
        custom_phone_number=req.custom_phone_number,
        account_sid=req.account_sid,
        auth_token=req.auth_token,
        from_number=req.from_number
    )
