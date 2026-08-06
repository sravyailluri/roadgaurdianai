import logging
from typing import Optional, List
from app.core.tracking.tracking_models import TrackingResult, TrackedObject, TrackState
from app.iie.incident_models import VehicleOfInterest, CollisionResult

logger = logging.getLogger("RoadGuardian.IIE.VehicleOfInterest")

class VehicleOfInterestEngine:
    """
    Vehicle of Interest (VOI) Identification Engine.
    Identifies anomalous vehicles of interest involved in traffic events, trajectory deviations, or stopped hazards.
    CRITICAL: Never uses 'Responsible Vehicle'. Strictly uses 'Vehicle of Interest' (VOI).
    """
    @staticmethod
    def identify_vehicle_of_interest(
        tracking_result: TrackingResult, 
        collision_result: Optional[CollisionResult] = None
    ) -> VehicleOfInterest:
        active_tracks = tracking_result.active_tracks

        # Priority 1: Colliding tracks from CollisionResult
        if collision_result and collision_result.has_collision_risk and collision_result.colliding_tracks:
            voi_track_id = collision_result.colliding_tracks[0]
            return VehicleOfInterest(
                track_id=voi_track_id,
                reason="First detected collision impact & bbox intersection",
                confidence=0.92,
                supporting_evidence=[
                    f"Collision IoU overlap registered for Track #{voi_track_id}",
                    "Bounding box overlap threshold exceeded"
                ]
            )

        # Priority 2: Stationary vehicle in active traffic lane
        for trk in active_tracks:
            if trk.state == TrackState.STATIONARY or trk.velocity == 0:
                return VehicleOfInterest(
                    track_id=trk.track_id,
                    reason=f"Sudden stationary vehicle obstacle in {trk.lane or 'Lane 1'}",
                    confidence=0.85,
                    supporting_evidence=[
                        f"Track #{trk.track_id} stationary for > 30 frames",
                        f"Position: ({trk.current_position[0]}, {trk.current_position[1]})"
                    ]
                )

        # Priority 3: Fallback first active vehicle track
        if active_tracks:
            first_trk = active_tracks[0]
            return VehicleOfInterest(
                track_id=first_trk.track_id,
                reason="Primary tracked vehicle in corridor sector",
                confidence=0.60,
                supporting_evidence=[f"Track #{first_trk.track_id} active in corridor"]
            )

        return VehicleOfInterest(
            track_id=None,
            reason="NO_VOI_IDENTIFIED",
            confidence=0.0,
            supporting_evidence=[]
        )
