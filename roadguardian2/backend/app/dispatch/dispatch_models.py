from pydantic import BaseModel
from typing import List, Optional
from enum import Enum

class DispatchStatus(str, Enum):
    PENDING = "Pending"
    ACCEPTED = "Accepted"
    EN_ROUTE = "En Route"
    ARRIVED = "Arrived"
    COMPLETED = "Completed"

class ServiceType(str, Enum):
    POLICE = "Police"
    AMBULANCE = "Ambulance"
    HOSPITAL = "Hospital"
    HIGHWAY_PATROL = "Highway Patrol"
    TOW_TRUCK = "Tow Truck"

class EmergencyServiceDispatch(BaseModel):
    service_id: str
    service_type: ServiceType
    unit_name: str
    status: DispatchStatus
    eta_minutes: Optional[int] = None
    contact_number: str
    assigned_time: str

class IncidentDispatchWorkflow(BaseModel):
    incident_id: str
    camera_id: str
    location: str
    priority: str  # HIGH, CRITICAL, MEDIUM, LOW
    dispatches: List[EmergencyServiceDispatch]
    overall_status: str
