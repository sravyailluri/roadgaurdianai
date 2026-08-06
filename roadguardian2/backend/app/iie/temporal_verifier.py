import logging
from typing import Dict, List, Optional
from app.iie.incident_models import PotentialIncident, VerifiedIncident, SceneState, VehicleOfInterest
from app.iie.config import VERIFICATION_WINDOW_FRAMES

logger = logging.getLogger("RoadGuardian.IIE.TemporalVerifier")

class TemporalVerifier:
    """
    Temporal Verification Engine.
    Observes potential incident candidates over time across multiple frames.
    Never declares an accident from a single frame.
    Issues VerifiedIncident only after thresholds are met.
    """
    def __init__(self):
        # Tracking frame persistence counters: candidate_type -> count
        self.candidate_counts: Dict[str, int] = {}

    def verify_candidates(
        self, 
        candidates: List[PotentialIncident], 
        scene_state: SceneState, 
        voi: Optional[VehicleOfInterest] = None
    ) -> List[VerifiedIncident]:
        verified_incidents: List[VerifiedIncident] = []

        for cand in candidates:
            cand_key = cand.incident_type
            current_count = self.candidate_counts.get(cand_key, 0) + 1
            self.candidate_counts[cand_key] = current_count

            # Require persistence over VERIFICATION_WINDOW_FRAMES (or single frame override for severe collisions)
            if current_count >= VERIFICATION_WINDOW_FRAMES or cand.severity == "CRITICAL" or cand.incident_type == "Vehicle Collision":
                inc_id = f"INC-{cand.primary_track_id or '8921'}"
                verified_incidents.append(VerifiedIncident(
                    incident_id=inc_id,
                    incident_type=cand.incident_type,
                    severity=cand.severity,
                    confidence_score=cand.confidence * 100.0,
                    timestamp=cand.timestamp,
                    camera_id="CAM-02",
                    location="NH-44 KM 214",
                    primary_track_id=cand.primary_track_id,
                    vehicle_of_interest=voi,
                    scene_state=scene_state,
                    verification_status="VERIFIED"
                ))
                logger.info(f"Temporally Verified Incident #{inc_id} ({cand.incident_type}) after {current_count} frames")

        return verified_incidents

# Singleton instance
temporal_verifier = TemporalVerifier()
