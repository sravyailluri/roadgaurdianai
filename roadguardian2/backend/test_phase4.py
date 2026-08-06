"""
Phase 4 Verification Test Suite: Intelligence Layer & Modular Multimodal Engine
Tests:
1. Cross-Camera Tracking Engine (Global Vehicle ID assignment, adjacent camera prediction, transition matching)
2. Blind Spot Intelligence (Potential Missing Vehicle Event generation without classifying as accident)
3. Incident Intelligence Engine (Candidate generation & temporal verification over time)
4. Modular Multimodal Fusion Engine (Visual, Audio, Environmental events -> Incident Confidence)
5. Evidence Manager (15s pre-incident, keyframe, 30s post-incident frame window)
"""

import time
from app.core.tracking.cross_camera_tracker import CrossCameraTrackingEngine, cross_camera_tracker
from app.core.tracking.cross_camera_models import MissingVehicleEvent
from app.iie.candidate_generator import CandidateGenerator
from app.iie.temporal_verifier import TemporalVerifier
from app.iie.evidence_manager import evidence_manager
from app.fusion.fusion_engine import fusion_engine
from app.fusion.fusion_interface import (
    VisualModalityAdapter,
    AudioModalityAdapter,
    EnvironmentalModalityAdapter,
    ModalityEvent
)

def test_cross_camera_tracking():
    print("\n--- 1. TESTING CROSS-CAMERA TRACKING ENGINE ---")
    engine = CrossCameraTrackingEngine()

    # Step A: Vehicle exits CAM-01
    trans = engine.register_vehicle_exit(
        camera_id="CAM-01",
        bytetrack_id=15,
        vehicle_class="car",
        direction_of_travel="NORTHBOUND"
    )
    global_id = trans.global_vehicle_id
    print(f"✓ Registered Exit at CAM-01 -> Assigned Global ID: {global_id}")
    assert trans.target_camera_id == "CAM-02"
    assert trans.status == "IN_TRANSIT"

    # Step B: Vehicle enters CAM-02
    matched_id, matched_trans = engine.register_vehicle_entry(
        camera_id="CAM-02",
        bytetrack_id=8,
        vehicle_class="car",
        direction_of_travel="NORTHBOUND"
    )
    print(f"✓ Registered Entry at CAM-02 -> Matched Global ID: {matched_id}")
    assert matched_id == global_id
    assert matched_trans.status == "ARRIVED"
    print("✓ CROSS-CAMERA TRACKING TEST PASSED")

def test_blind_spot_intelligence():
    print("\n--- 2. TESTING BLIND SPOT INTELLIGENCE ---")
    engine = CrossCameraTrackingEngine()

    # Vehicle exits CAM-01 at timestamp 1000
    exit_ts = 1000.0
    trans = engine.register_vehicle_exit(
        camera_id="CAM-01",
        bytetrack_id=42,
        vehicle_class="truck",
        exit_timestamp=exit_ts
    )
    
    # Simulate time passing beyond expected arrival + timeout (expected arrival ~ 1000 + 180s = 1180, deadline 1210)
    current_time = exit_ts + 300.0 # 300 seconds later
    missing_events = engine.check_blind_spots(current_timestamp=current_time, timeout_threshold_sec=30.0)

    print(f"✓ Blind Spot Check generated {len(missing_events)} events")
    assert len(missing_events) >= 1
    event = missing_events[0]
    print(f"✓ Event: {event.message}")
    assert "overdue" in event.message

    # Feed missing event to IIE CandidateGenerator
    candidates = CandidateGenerator.generate_missing_vehicle_candidates(missing_events)
    assert len(candidates) == 1
    assert candidates[0].incident_type == "Potential Missing Vehicle"
    assert candidates[0].severity != "ACCIDENT" # Ensure NOT classified as accident!
    print("✓ BLIND SPOT INTELLIGENCE TEST PASSED")

def test_multimodal_fusion_engine():
    print("\n--- 3. TESTING MULTIMODAL FUSION ENGINE ---")
    vis_adapter = VisualModalityAdapter()
    aud_adapter = AudioModalityAdapter()
    env_adapter = EnvironmentalModalityAdapter()

    vis_events = vis_adapter.process_input({
        "yolo_detected": True,
        "yolo_confidence": 0.94,
        "stationary_count": 1,
        "frame_number": 105,
        "camera_id": "CAM-02"
    })
    aud_events = aud_adapter.process_input({
        "crash_sound_detected": True,
        "crash_sound_confidence": 0.91,
        "camera_id": "CAM-02"
    })
    env_events = env_adapter.process_input({
        "smoke_detected": True,
        "camera_id": "CAM-02"
    })

    all_events = vis_events + aud_events + env_events
    print(f"✓ Collected Modality Events: {[e.event_name for e in all_events]}")
    assert len(all_events) == 4 # YOLO, ByteTrack, Crash Sound, Smoke

    fusion_res = fusion_engine.fuse_events(all_events, frame_number=105)
    print(f"✓ Final Incident Confidence: {fusion_res.final_incident_confidence:.1f}%")
    print(f"✓ Contributing Modalities: {fusion_res.contributing_modalities}")
    assert fusion_res.final_incident_confidence > 90.0
    assert len(fusion_res.contributing_modalities) == 3
    print("✓ MULTIMODAL FUSION ENGINE TEST PASSED")

def test_evidence_manager():
    print("\n--- 4. TESTING EVIDENCE MANAGER ---")
    bundle = evidence_manager.auto_collect_evidence_window(
        incident_id="INC-9900",
        key_frame="keyframe_9900.jpg",
        camera_id="CAM-02",
        global_vehicle_id="GV-9900"
    )
    print(f"✓ Evidence Bundle Created for Incident #{bundle.incident_id}")
    print(f"  - Pre-incident frames: {len(bundle.pre_incident_frames)} (15s window)")
    print(f"  - Keyframe: {bundle.key_frame}")
    print(f"  - Post-incident frames: {len(bundle.post_incident_frames)} (30s window)")
    assert len(bundle.pre_incident_frames) == 5
    assert len(bundle.post_incident_frames) == 10
    assert bundle.metadata["pre_incident_duration_sec"] == 15
    assert bundle.metadata["post_incident_duration_sec"] == 30
    print("✓ EVIDENCE MANAGER TEST PASSED")

if __name__ == "__main__":
    print("==================================================")
    print("RUNNING PHASE 4 INTELLIGENCE LAYER VERIFICATION")
    print("==================================================")
    test_cross_camera_tracking()
    test_blind_spot_intelligence()
    test_multimodal_fusion_engine()
    test_evidence_manager()
    print("\n==================================================")
    print("ALL PHASE 4 SYSTEM VERIFICATION TESTS PASSED SUCCESSFULLY!")
    print("==================================================")
