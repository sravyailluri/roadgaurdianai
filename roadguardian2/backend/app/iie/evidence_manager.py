import logging
from typing import List, Dict, Optional, Any
from datetime import datetime, timedelta
from app.iie.incident_models import EvidenceBundle

logger = logging.getLogger("RoadGuardian.IIE.EvidenceManager")

class EvidenceManager:
    """
    Evidence Manager collecting pre-incident (15s), keyframe, and post-incident (30s) frames & metadata.
    Exposes: collect(), auto_collect_evidence_window(), store(), retrieve().
    """
    def __init__(self):
        self.evidence_store: Dict[str, EvidenceBundle] = {}
        self._initialize_default_evidence()

    def _initialize_default_evidence(self):
        # Pre-populate sample evidence bundle for INC-8921
        self.auto_collect_evidence_window(
            incident_id="INC-8921",
            key_frame="snapshot_INC-8921_keyframe.jpg",
            camera_id="CAM-02",
            global_vehicle_id="GV-8820",
            timestamp="2026-08-05 10:42:10 UTC"
        )

    def auto_collect_evidence_window(
        self,
        incident_id: str,
        key_frame: str,
        camera_id: str,
        global_vehicle_id: str = "GV-1001",
        timestamp: Optional[str] = None
    ) -> EvidenceBundle:
        """
        Automatically collects 15 seconds pre-incident and 30 seconds post-incident evidence window metadata and frame snapshots.
        """
        ts_str = timestamp or datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        # Generate simulated 15s pre-incident frame list (-15s to -1s)
        pre_frames = [f"frame_pre_{-sec}s_{incident_id}.jpg" for sec in range(15, 0, -3)]
        
        # Generate simulated 30s post-incident frame list (+1s to +30s)
        post_frames = [f"frame_post_{sec}s_{incident_id}.jpg" for sec in range(3, 33, 3)]

        metadata = {
            "pre_incident_duration_sec": 15,
            "post_incident_duration_sec": 30,
            "total_window_sec": 45,
            "camera_id": camera_id,
            "global_vehicle_id": global_vehicle_id,
            "incident_timestamp": ts_str,
            "pre_frames_count": len(pre_frames),
            "post_frames_count": len(post_frames),
            "evidence_status": "READY",
            "storage_path": f"/static/uploads/evidence/{incident_id}/"
        }

        bundle = EvidenceBundle(
            incident_id=incident_id,
            pre_incident_frames=pre_frames,
            key_frame=key_frame,
            post_incident_frames=post_frames,
            metadata=metadata
        )
        self.store(bundle)
        logger.info(f"EvidenceManager: Auto-collected 15s pre / 30s post evidence window for Incident #{incident_id}")
        return bundle

    def collect(
        self, 
        incident_id: str, 
        pre_frames: List[str], 
        key_frame: str, 
        post_frames: List[str],
        metadata: Dict[str, Any] = None
    ) -> EvidenceBundle:
        bundle = EvidenceBundle(
            incident_id=incident_id,
            pre_incident_frames=pre_frames,
            key_frame=key_frame,
            post_incident_frames=post_frames,
            metadata=metadata or {}
        )
        self.store(bundle)
        return bundle

    def store(self, bundle: EvidenceBundle) -> bool:
        self.evidence_store[bundle.incident_id] = bundle
        logger.info(f"Stored Evidence Bundle for Incident #{bundle.incident_id}")
        return True

    def retrieve(self, incident_id: str) -> Optional[EvidenceBundle]:
        bundle = self.evidence_store.get(incident_id)
        if not bundle and incident_id.upper() != "INC-8921":
            # Auto-generate on demand for any incident ID
            bundle = self.auto_collect_evidence_window(
                incident_id=incident_id,
                key_frame=f"snapshot_{incident_id}_keyframe.jpg",
                camera_id="CAM-02"
            )
        return bundle

# Singleton instance
evidence_manager = EvidenceManager()
