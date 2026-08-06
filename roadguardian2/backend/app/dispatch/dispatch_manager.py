import logging
from datetime import datetime
from typing import List
from app.dispatch.dispatch_models import (
    IncidentDispatchWorkflow, 
    EmergencyServiceDispatch, 
    ServiceType, 
    DispatchStatus
)

logger = logging.getLogger("RoadGuardian.DispatchManager")

class DispatchManager:
    """
    Manages Emergency Dispatch workflows for National Highway Incident Monitoring System.
    Tracks Police, Ambulance, Hospital, Highway Patrol, and Tow Truck dispatches.
    """
    @staticmethod
    def get_mock_dispatch_workflow(incident_id: str = "INC-8921") -> IncidentDispatchWorkflow:
        timestamp_str = datetime.utcnow().strftime("%H:%M UTC")

        dispatches = [
            EmergencyServiceDispatch(
                service_id="DSP-POL-01",
                service_type=ServiceType.POLICE,
                unit_name="NH Highway Police Control Unit 4",
                status=DispatchStatus.ACCEPTED,
                eta_minutes=6,
                contact_number="+91 112 / Control",
                assigned_time=timestamp_str
            ),
            EmergencyServiceDispatch(
                service_id="DSP-AMB-02",
                service_type=ServiceType.AMBULANCE,
                unit_name="108 Emergency Trauma Care Unit 12",
                status=DispatchStatus.EN_ROUTE,
                eta_minutes=8,
                contact_number="+91 108",
                assigned_time=timestamp_str
            ),
            EmergencyServiceDispatch(
                service_id="DSP-HSP-03",
                service_type=ServiceType.HOSPITAL,
                unit_name="Civil District Hospital Trauma Center",
                status=DispatchStatus.ACCEPTED,
                eta_minutes=None,
                contact_number="Trauma Alert Active",
                assigned_time=timestamp_str
            ),
            EmergencyServiceDispatch(
                service_id="DSP-PAT-04",
                service_type=ServiceType.HIGHWAY_PATROL,
                unit_name="NHAI Highway Patrol Vehicle 9",
                status=DispatchStatus.ARRIVED,
                eta_minutes=0,
                contact_number="Patrol Unit 9",
                assigned_time=timestamp_str
            ),
            EmergencyServiceDispatch(
                service_id="DSP-TOW-05",
                service_type=ServiceType.TOW_TRUCK,
                unit_name="Heavy Crane & Recovery Vehicle 3",
                status=DispatchStatus.PENDING,
                eta_minutes=15,
                contact_number="Recovery Ops",
                assigned_time=timestamp_str
            ),
        ]

        return IncidentDispatchWorkflow(
            incident_id=incident_id,
            camera_id="CAM-02",
            location="NH-44 KM 212",
            priority="HIGH",
            dispatches=dispatches,
            overall_status="ACTIVE_DISPATCH"
        )

# Singleton instance
dispatch_manager = DispatchManager()
