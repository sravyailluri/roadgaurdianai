import logging
from typing import List, Dict, Optional
from app.mire.incident_models import EvidencePackage

logger = logging.getLogger("RoadGuardian.EvidenceManager")

class EvidenceManager:
    """
    Evidence Manager storing pre-incident, incident keyframe, and post-incident video frames.
    Exposes: collect(), store(), retrieve().
    """
    def __init__(self):
        self.evidence_store: Dict[str, EvidencePackage] = {}

    def collect(self, incident_id: str, pre_frames: List[str], key_frame: str, post_frames: List[str]) -> EvidencePackage:
        package = EvidencePackage(
            incident_id=incident_id,
            pre_incident_frames=pre_frames,
            key_frame=key_frame,
            post_incident_frames=post_frames
        )
        return package

    def store(self, package: EvidencePackage) -> bool:
        self.evidence_store[package.incident_id] = package
        logger.info(f"Stored evidence package for incident {package.incident_id}")
        return True

    def retrieve(self, incident_id: str) -> Optional[EvidencePackage]:
        return self.evidence_store.get(incident_id)

# Singleton instance
evidence_manager = EvidenceManager()
