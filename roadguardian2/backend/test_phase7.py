"""
Phase 7 System Verification Test Suite: Multi-Highway Management & Edge Deployment
Tests:
1. Multi-Highway Management API (/api/highways)
2. Camera Management & Health Monitoring API (/api/cameras/management)
3. Control Center Audit Trail API (/api/audit/logs & /api/audit/log)
4. Multi-Criteria Incident Search API (/api/incidents/search)
"""

from app.api.endpoints.highways import get_highways
from app.api.endpoints.cameras import get_camera_management_list
from app.api.endpoints.audit import get_audit_logs, create_audit_log, AuditLogEntry
from app.api.endpoints.incidents import search_incidents

def test_phase7_multi_highway():
    print("=" * 80)
    print("RUNNING PHASE 7 SYSTEM VERIFICATION: MULTI-HIGHWAY & EDGE PLATFORM")
    print("=" * 80)

    # 1. Multi-Highway Management API
    highways = get_highways()
    print(f"✓ 1. Multi-Highway Management -> Returned {len(highways)} corridors: {[h.code for h in highways]}")
    assert len(highways) >= 4
    assert "NH-44" in [h.code for h in highways]

    # 2. Camera Management & Health Monitoring API
    cameras = get_camera_management_list()
    print(f"✓ 2. Camera Management & Health -> Returned {len(cameras)} cameras: {[c.camera_id for c in cameras]}")
    online_cams = [c for c in cameras if c.status == "ONLINE"]
    assert len(online_cams) >= 3

    # 3. Control Center Audit Trail API
    logs = get_audit_logs()
    print(f"✓ 3. Audit Trail API -> Returned {len(logs)} audit entries")
    assert len(logs) >= 3

    # Test creating new audit entry
    new_entry = AuditLogEntry(
        log_id="AUD-TEST-99",
        timestamp="2026-08-05 10:45:00 UTC",
        operator_id="OP-8492",
        operator_name="S. Sharma",
        user_role="System Administrator",
        action_type="LOGIN",
        details="System Administrator session initiated"
    )
    create_audit_log(new_entry)
    updated_logs = get_audit_logs()
    print(f"✓ 3b. Audit Log Creation -> Verified log addition. Total logs: {len(updated_logs)}")
    assert updated_logs[0].log_id == "AUD-TEST-99"

    # 4. Multi-Criteria Incident Search API
    results_nh44 = search_incidents(highway="NH-44", severity="HIGH")
    print(f"✓ 4. Multi-Criteria Incident Search (NH-44, HIGH) -> Found {len(results_nh44)} matching incidents")
    assert len(results_nh44) >= 1

    print("\n" + "=" * 80)
    print("ALL PHASE 7 MULTI-HIGHWAY PLATFORM VERIFICATION TESTS PASSED!")
    print("=" * 80)

if __name__ == "__main__":
    test_phase7_multi_highway()
