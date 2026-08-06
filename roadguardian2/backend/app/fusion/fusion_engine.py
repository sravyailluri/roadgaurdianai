import logging
from datetime import datetime
from typing import List, Optional
from app.core.tracking.tracking_models import TrackingResult
from app.audio.audio_models import AudioResult
from app.fusion.fusion_models import FusionResult, SensorSyncState
from app.fusion.fusion_rules import FusionRules
from app.fusion.fusion_interface import ModalityEvent

logger = logging.getLogger("RoadGuardian.FusionEngine")

class FusionEngine:
    """
    Modular Multimodal Fusion Engine for RoadGuardian AI.
    Combines events from Visual (YOLO, ByteTrack, Cross-Camera), Audio (Crash, Horn, Siren),
    and Environmental (Smoke, Fire, Weather) modalities into a final Incident Confidence.
    """
    def __init__(self):
        logger.info("FusionEngine initialized for modular multimodal sensor integration.")

    def fuse_events(self, events: List[ModalityEvent], frame_number: int = 0) -> FusionResult:
        """
        Modular fusion interface: Aggregates list of ModalityEvent objects into final incident confidence score.
        """
        ts = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        if not events:
            return FusionResult(
                timestamp=ts,
                frame_number=frame_number,
                sensor_sync_state=SensorSyncState(),
                modality_events=[],
                fusion_score=1.0,
                final_incident_confidence=0.0,
                multimodal_anomaly_detected=False,
                contributing_modalities=[]
            )

        modalities_present = list(set([e.modality_type for e in events]))
        
        # Calculate weighted confidence across events
        # Multiple confirming modalities boost overall confidence score
        base_confidence = max([e.confidence for e in events]) * 100.0
        modality_boost = (len(modalities_present) - 1) * 10.0
        final_confidence = min(99.9, base_confidence + modality_boost)

        fusion_score = 1.0 + (len(modalities_present) * 0.4)
        multimodal_anomaly = len(events) > 1 or any(e.confidence > 0.8 for e in events)

        return FusionResult(
            timestamp=ts,
            frame_number=frame_number,
            sensor_sync_state=SensorSyncState(
                vision_active="VISUAL" in modalities_present,
                audio_active="AUDIO" in modalities_present,
                environmental_active="ENVIRONMENTAL" in modalities_present,
                sync_delay_ms=3.8,
                is_synchronized=True
            ),
            modality_events=events,
            fusion_score=fusion_score,
            final_incident_confidence=final_confidence,
            multimodal_anomaly_detected=multimodal_anomaly,
            contributing_modalities=modalities_present
        )

    def fuse(self, tracking_result: TrackingResult, audio_result: AudioResult) -> FusionResult:
        """
        Legacy/Direct Method: Fuses visual tracking telemetry with acoustic perception data.
        """
        timestamp_str = tracking_result.timestamp or datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        frame_num = tracking_result.frame_number

        sync_state = SensorSyncState(
            vision_active=True,
            audio_active=True,
            environmental_active=False,
            sync_delay_ms=4.2,
            is_synchronized=True
        )

        fusion_score, multimodal_anomaly = FusionRules.evaluate_sensor_correlation(
            tracking_result, 
            audio_result
        )

        # Convert to events list for internal unified model
        events = []
        if tracking_result.stationary_count > 0:
            events.append(ModalityEvent(
                event_id=f"VIS-{frame_num}",
                modality_type="VISUAL",
                event_name="BYTETRACK_STATIONARY",
                confidence=0.85,
                timestamp=timestamp_str
            ))
        if audio_result.has_critical_audio:
            events.append(ModalityEvent(
                event_id=f"AUD-{frame_num}",
                modality_type="AUDIO",
                event_name="CRASH_SOUND" if audio_result.crash_sound_detected else "HORN",
                confidence=audio_result.audio_confidence,
                timestamp=timestamp_str
            ))

        base_res = self.fuse_events(events, frame_number=frame_num)
        base_res.tracking_result = tracking_result
        base_res.audio_result = audio_result
        base_res.fusion_score = fusion_score
        base_res.multimodal_anomaly_detected = multimodal_anomaly
        return base_res

# Singleton instance
fusion_engine = FusionEngine()
