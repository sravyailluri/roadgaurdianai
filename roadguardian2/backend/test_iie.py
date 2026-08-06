"""
Unit & System Verification Test Suite for Phase 4: Incident Intelligence Engine (IIE).
Tests 5 operational scenarios:
1. Vehicle collision
2. Vehicle stopped on shoulder
3. Lane blockage
4. Traffic congestion
5. Normal traffic (No incident)
"""

from app.core.tracking.tracking_models import (
    TrackingResult, 
    TrackedObject, 
    TrackState, 
    ObjectCount
)
from app.schemas.detection import BoundingBox
from app.iie.scene_understanding import SceneUnderstandingEngine
from app.iie.collision_analyzer import CollisionAnalyzer
from app.iie.vehicle_of_interest import VehicleOfInterestEngine
from app.iie.confidence_engine import ConfidenceEngine
from app.iie.candidate_generator import CandidateGenerator
from app.iie.temporal_verifier import TemporalVerifier

def create_mock_track(track_id: int, x1: int, y1: int, x2: int, y2: int, state: TrackState = TrackState.MOVING, velocity: float = 60.0):
    return TrackedObject(
        track_id=track_id,
        object_class="car",
        confidence=0.95,
        bbox=BoundingBox(x1=x1, y1=y1, x2=x2, y2=y2, width=x2-x1, height=y2-y1),
        current_position=((x1+x2)//2, (y1+y2)//2),
        previous_position=((x1+x2)//2 - 5, (y1+y2)//2),
        velocity=velocity,
        trajectory=[],
        frame_count=35,
        timestamp="2026-08-05 10:42:00 UTC",
        time_alive=5.0,
        state=state,
        lane="Lane 1"
    )

def test_scenario_1_vehicle_collision():
    print("\n--- TEST SCENARIO 1: VEHICLE COLLISION ---")
    t1 = create_mock_track(1, 100, 100, 200, 200, TrackState.MOVING, 40.0)
    t2 = create_mock_track(2, 110, 110, 210, 210, TrackState.MOVING, 0.0) # Overlapping bboxes
    
    tracking_res = TrackingResult(
        frame_number=100,
        timestamp="2026-08-05 10:42:00 UTC",
        active_tracks=[t1, t2],
        events=[],
        statistics=ObjectCount(cars=2),
        tracked_vehicles_count=2,
        tracked_persons_count=0,
        stationary_count=1
    )

    scene = SceneUnderstandingEngine.analyze_scene(tracking_res)
    collision = CollisionAnalyzer.analyze_collision_risk(tracking_res)
    voi = VehicleOfInterestEngine.identify_vehicle_of_interest(tracking_res, collision)
    conf = ConfidenceEngine.calculate_confidence(scene, collision)
    candidates = CandidateGenerator.generate_candidates(tracking_res, scene, collision)
    verifier = TemporalVerifier()
    verified = verifier.verify_candidates(candidates, scene, voi)

    print(f"Collision Risk Detected: {collision.has_collision_risk} (Prob: {collision.impact_probability:.2f})")
    print(f"Vehicle of Interest (VOI): #{voi.track_id} (Reason: {voi.reason})")
    print(f"Confidence Score: {conf.total_confidence_score:.1f}%")
    print(f"Verified Incidents Issued: {len(verified)}")
    assert collision.has_collision_risk == True
    assert voi.track_id == 1
    assert len(verified) >= 1
    print("✓ SCENARIO 1 PASSED")

def test_scenario_2_vehicle_stopped():
    print("\n--- TEST SCENARIO 2: VEHICLE STOPPED ON SHOULDER ---")
    t1 = create_mock_track(1, 100, 100, 200, 200, TrackState.STATIONARY, 0.0)
    
    tracking_res = TrackingResult(
        frame_number=105,
        timestamp="2026-08-05 10:42:05 UTC",
        active_tracks=[t1],
        events=[],
        statistics=ObjectCount(cars=1),
        tracked_vehicles_count=1,
        tracked_persons_count=0,
        stationary_count=1
    )

    scene = SceneUnderstandingEngine.analyze_scene(tracking_res)
    collision = CollisionAnalyzer.analyze_collision_risk(tracking_res)
    voi = VehicleOfInterestEngine.identify_vehicle_of_interest(tracking_res, collision)
    conf = ConfidenceEngine.calculate_confidence(scene, collision)

    print(f"Vehicle Stationary Flagged: {scene.vehicle_stationary}")
    print(f"Vehicle of Interest (VOI): #{voi.track_id} (Reason: {voi.reason})")
    print(f"Confidence Score: {conf.total_confidence_score:.1f}%")
    assert scene.vehicle_stationary == True
    assert voi.track_id == 1
    print("✓ SCENARIO 2 PASSED")

def test_scenario_3_lane_blockage():
    print("\n--- TEST SCENARIO 3: LANE BLOCKAGE (MULTIPLE STOPPED) ---")
    t1 = create_mock_track(1, 100, 100, 200, 200, TrackState.STATIONARY, 0.0)
    t2 = create_mock_track(2, 300, 100, 400, 200, TrackState.STATIONARY, 0.0)
    t3 = create_mock_track(3, 500, 100, 600, 200, TrackState.STATIONARY, 0.0)

    tracking_res = TrackingResult(
        frame_number=110,
        timestamp="2026-08-05 10:42:10 UTC",
        active_tracks=[t1, t2, t3],
        events=[],
        statistics=ObjectCount(cars=3),
        tracked_vehicles_count=3,
        tracked_persons_count=0,
        stationary_count=3
    )

    scene = SceneUnderstandingEngine.analyze_scene(tracking_res)
    print(f"Road Blocked Flagged: {scene.road_blocked}")
    assert scene.road_blocked == True
    print("✓ SCENARIO 3 PASSED")

def test_scenario_4_traffic_congestion():
    print("\n--- TEST SCENARIO 4: TRAFFIC CONGESTION ---")
    tracks = [create_mock_track(i, i*100, 100, i*100+80, 200, TrackState.MOVING, 15.0) for i in range(1, 8)]

    tracking_res = TrackingResult(
        frame_number=115,
        timestamp="2026-08-05 10:42:15 UTC",
        active_tracks=tracks,
        events=[],
        statistics=ObjectCount(cars=7),
        tracked_vehicles_count=7,
        tracked_persons_count=0,
        stationary_count=0
    )

    scene = SceneUnderstandingEngine.analyze_scene(tracking_res)
    print(f"Traffic Congestion Flagged: {scene.traffic_congestion}")
    assert scene.traffic_congestion == True
    print("✓ SCENARIO 4 PASSED")

def test_scenario_5_no_incident():
    print("\n--- TEST SCENARIO 5: NORMAL TRAFFIC (NO INCIDENT) ---")
    t1 = create_mock_track(1, 100, 100, 180, 200, TrackState.MOVING, 65.0)
    t2 = create_mock_track(2, 400, 100, 480, 200, TrackState.MOVING, 70.0)

    tracking_res = TrackingResult(
        frame_number=120,
        timestamp="2026-08-05 10:42:20 UTC",
        active_tracks=[t1, t2],
        events=[],
        statistics=ObjectCount(cars=2),
        tracked_vehicles_count=2,
        tracked_persons_count=0,
        stationary_count=0
    )

    scene = SceneUnderstandingEngine.analyze_scene(tracking_res)
    collision = CollisionAnalyzer.analyze_collision_risk(tracking_res)
    conf = ConfidenceEngine.calculate_confidence(scene, collision)

    print(f"Abnormal Behavior Flagged: {scene.abnormal_behavior}")
    print(f"Confidence Score: {conf.total_confidence_score:.1f}%")
    assert scene.abnormal_behavior == False
    assert collision.has_collision_risk == False
    assert conf.total_confidence_score < 50.0
    print("✓ SCENARIO 5 PASSED")

if __name__ == "__main__":
    print("==================================================")
    print("RUNNING IIE TEST SUITE (PHASE 4 VERIFICATION)")
    print("==================================================")
    test_scenario_1_vehicle_collision()
    test_scenario_2_vehicle_stopped()
    test_scenario_3_lane_blockage()
    test_scenario_4_traffic_congestion()
    test_scenario_5_no_incident()
    print("\n==================================================")
    print("ALL 5 IIE SCENARIO VERIFICATION TESTS PASSED SUCCESSFULLY!")
    print("==================================================")
