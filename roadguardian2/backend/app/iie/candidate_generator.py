import logging
from datetime import datetime
from typing import List, Optional
from app.core.tracking.tracking_models import TrackingResult, TrackState
from app.iie.incident_models import PotentialIncident, SceneState, CollisionResult

logger = logging.getLogger("RoadGuardian.IIE.CandidateGenerator")

class CandidateGenerator:
    """
    Generates Candidate PotentialIncident objects.
    Does NOT declare incidents as verified.
    """
    @staticmethod
    def generate_candidates(
        tracking_result: TrackingResult, 
        scene_state: SceneState, 
        collision_result: CollisionResult
    ) -> List[PotentialIncident]:
        candidates: List[PotentialIncident] = []
        timestamp_str = tracking_result.timestamp or datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        frame_num = tracking_result.frame_number

        # Candidate 1: Collision risk detected
        if collision_result.has_collision_risk:
            pri_id = collision_result.colliding_tracks[0] if collision_result.colliding_tracks else None
            candidates.append(PotentialIncident(
                candidate_id=f"CAND-COL-{frame_num}",
                incident_type="Vehicle Collision",
                severity="HIGH",
                confidence=0.85,
                timestamp=timestamp_str,
                primary_track_id=pri_id,
                frame_number=frame_num,
                observed_frames=1
            ))

        # Candidate 2: Stationary vehicle obstacle
        if scene_state.vehicle_stationary and not collision_result.has_collision_risk:
            pri_id = None
            for trk in tracking_result.active_tracks:
                if trk.state == TrackState.STATIONARY or trk.velocity == 0:
                    pri_id = trk.track_id
                    break

            candidates.append(PotentialIncident(
                candidate_id=f"CAND-STATIONARY-{frame_num}",
                incident_type="Vehicle Stopped",
                severity="MEDIUM",
                confidence=0.75,
                timestamp=timestamp_str,
                primary_track_id=pri_id,
                frame_number=frame_num,
                observed_frames=1
            ))

        # Candidate 3: Pedestrian on highway
        if scene_state.pedestrian_presence:
            candidates.append(PotentialIncident(
                candidate_id=f"CAND-PED-{frame_num}",
                incident_type="Pedestrian On Road",
                severity="HIGH",
                confidence=0.80,
                timestamp=timestamp_str,
                primary_track_id=None,
                frame_number=frame_num,
                observed_frames=1
            ))

        return candidates

    @staticmethod
    def generate_missing_vehicle_candidates(missing_events: list) -> List[PotentialIncident]:
        """
        Generates candidates for blind spot missing vehicle events.
        Do NOT classify as an accident!
        """
        candidates: List[PotentialIncident] = []
        for evt in missing_events:
            candidates.append(PotentialIncident(
                candidate_id=f"CAND-MISSING-{evt.global_vehicle_id}",
                incident_type="Potential Missing Vehicle",
                severity="MEDIUM",
                confidence=evt.confidence,
                timestamp=datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC"),
                primary_track_id=None,
                frame_number=0,
                observed_frames=1
            ))
        return candidates

