"""
Demonstration Script: Cross-Camera Tracking Workflow (CAM-01 -> CAM-02)
Demonstrates:
1. Vehicle detection at Camera A (CAM-01) with local ByteTrack ID #12.
2. Vehicle exiting Camera A towards Camera B (CAM-02).
3. Assignment of Global Vehicle ID (GV-1001) and target arrival estimation.
4. Vehicle detection at Camera B (CAM-02) with local ByteTrack ID #8.
5. Matching & continuity preservation: same Global Vehicle ID maintained across cameras.
"""

import time
from app.core.tracking.cross_camera_tracker import CrossCameraTrackingEngine

def run_cross_camera_demo():
    print("=" * 70)
    print("ROADGUARDIAN AI - CROSS-CAMERA TRACKING ENGINE DEMONSTRATION")
    print("=" * 70)

    engine = CrossCameraTrackingEngine()

    # Step 1: Vehicle detected at Camera A (CAM-01, KM 210)
    cam_a_id = "CAM-01"
    bytetrack_id_a = 12
    vehicle_class = "car"
    direction = "NORTHBOUND"
    exit_time = time.time()

    print(f"\n[STEP 1: CAMERA A DETECTS VEHICLE EXIT]")
    print(f"  • Camera ID: {cam_a_id} (NH-44 KM 210)")
    print(f"  • Local ByteTrack ID: #{bytetrack_id_a}")
    print(f"  • Vehicle Class: {vehicle_class.upper()}")
    print(f"  • Direction: {direction}")

    # Register exit at Camera A
    transition = engine.register_vehicle_exit(
        camera_id=cam_a_id,
        bytetrack_id=bytetrack_id_a,
        vehicle_class=vehicle_class,
        direction_of_travel=direction,
        exit_timestamp=exit_time
    )

    global_id = transition.global_vehicle_id

    print(f"\n[STEP 2: CROSS-CAMERA ENGINE PREDICTION & GLOBAL ID ASSIGNMENT]")
    print(f"  [+] Assigned Global Vehicle ID: {global_id}")
    print(f"  [+] Target Adjacent Camera: {transition.target_camera_id} (NH-44 KM 214)")
    print(f"  [+] Distance: 4.0 km")
    print(f"  [+] Estimated Travel Time: {transition.estimated_travel_time_sec:.1f} seconds")
    print(f"  [+] Transition Status: {transition.status}")

    # Step 3: Vehicle in transit between Camera A and Camera B
    print(f"\n[STEP 3: VEHICLE IN TRANSIT BETWEEN CAMERAS]")
    global_track = engine.get_global_track(global_id)
    print(f"  • Track Status: {global_track.status}")
    print(f"  • Current Journey History: {global_track.journey_history}")

    # Step 4: Vehicle arrives at Camera B (CAM-02, KM 214) with new local ByteTrack ID #8
    cam_b_id = "CAM-02"
    bytetrack_id_b = 8
    entry_time = exit_time + 180.0 # Arrives 3 minutes later (180s)

    print(f"\n[STEP 4: CAMERA B DETECTS ARRIVING VEHICLE]")
    print(f"  • Camera ID: {cam_b_id} (NH-44 KM 214)")
    print(f"  • Local ByteTrack ID: #{bytetrack_id_b}")
    print(f"  • Vehicle Class: {vehicle_class.upper()}")
    print(f"  • Direction: {direction}")

    # Register entry at Camera B
    matched_global_id, resolved_trans = engine.register_vehicle_entry(
        camera_id=cam_b_id,
        bytetrack_id=bytetrack_id_b,
        vehicle_class=vehicle_class,
        direction_of_travel=direction,
        entry_timestamp=entry_time
    )

    print(f"\n[STEP 5: CROSS-CAMERA MATCHING & CONTINUITY VERIFICATION]")
    print(f"  [+] Matched Global Vehicle ID: {matched_global_id}")
    print(f"  [+] Match Confirmed: {matched_global_id == global_id}")
    print(f"  [+] Transition Status: {resolved_trans.status}")

    # Step 6: Final Global Track Dossier
    final_track = engine.get_global_track(matched_global_id)
    print(f"\n[STEP 6: FINAL GLOBAL VEHICLE JOURNEY DOSSIER]")
    print(f"  • Global Vehicle ID: {final_track.global_vehicle_id}")
    print(f"  • Current Camera: {final_track.current_camera_id}")
    print(f"  • Current Local ByteTrack ID: #{final_track.current_bytetrack_id}")
    print(f"  • Track Status: {final_track.status}")
    print(f"  • Full Journey History:")
    for hop in final_track.journey_history:
        print(f"     - Camera {hop['camera_id']} | ByteTrack #{hop['bytetrack_id']} | Status: {hop['status']}")

    print("\n" + "=" * 70)
    print("SUCCESS: CROSS-CAMERA VEHICLE CONTINUITY DEMONSTRATION COMPLETE")
    print("=" * 70)

if __name__ == "__main__":
    run_cross_camera_demo()
