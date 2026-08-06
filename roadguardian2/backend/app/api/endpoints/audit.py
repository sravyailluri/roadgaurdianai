from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter()

class AuditLogEntry(BaseModel):
    log_id: str
    timestamp: str
    operator_id: str
    operator_name: str
    user_role: str
    action_type: str  # LOGIN, INCIDENT_VIEWED, EVIDENCE_DOWNLOADED, DISPATCH_INITIATED, INCIDENT_CLOSED
    details: str
    ip_address: str = "10.14.2.100"

# In-memory store for audit trail entries
audit_trail_store: List[AuditLogEntry] = [
    AuditLogEntry(
        log_id="AUD-1001",
        timestamp="2026-08-05 10:43:05 UTC",
        operator_id="OP-8492",
        operator_name="S. Sharma (NHAI Desk 4)",
        user_role="NHAI Operator",
        action_type="DISPATCH_INITIATED",
        details="Authorized Emergency Dispatch for Incident #INC-8921 on NH-44 KM 214"
    ),
    AuditLogEntry(
        log_id="AUD-1002",
        timestamp="2026-08-05 10:42:15 UTC",
        operator_id="OP-8492",
        operator_name="S. Sharma (NHAI Desk 4)",
        user_role="NHAI Operator",
        action_type="EVIDENCE_DOWNLOADED",
        details="Downloaded Official Evidence Package PDF for Incident #INC-8921"
    ),
    AuditLogEntry(
        log_id="AUD-1003",
        timestamp="2026-08-05 10:42:10 UTC",
        operator_id="OP-8492",
        operator_name="S. Sharma (NHAI Desk 4)",
        user_role="NHAI Operator",
        action_type="INCIDENT_VIEWED",
        details="Opened Incident Details Dossier #INC-8921 (CAM-02)"
    ),
    AuditLogEntry(
        log_id="AUD-1004",
        timestamp="2026-08-05 09:00:00 UTC",
        operator_id="OP-8492",
        operator_name="S. Sharma (NHAI Desk 4)",
        user_role="NHAI Operator",
        action_type="LOGIN",
        details="Operator authenticated into NHAI Highway Operations Center Control Room Terminal"
    ),
]

@router.get("/logs", response_model=List[AuditLogEntry])
def get_audit_logs():
    """
    GET /api/audit/logs
    Returns system audit trail logs.
    """
    return audit_trail_store

@router.post("/log", response_model=AuditLogEntry)
def create_audit_log(entry: AuditLogEntry):
    """
    POST /api/audit/log
    Records a new operator action in the audit trail.
    """
    audit_trail_store.insert(0, entry)
    return entry
