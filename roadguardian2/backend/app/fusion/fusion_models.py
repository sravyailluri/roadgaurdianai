from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from app.core.tracking.tracking_models import TrackingResult
from app.audio.audio_models import AudioResult
from app.fusion.fusion_interface import ModalityEvent

class SensorSyncState(BaseModel):
    vision_active: bool = True
    audio_active: bool = True
    environmental_active: bool = True
    sync_delay_ms: float = 4.2
    is_synchronized: bool = True

class FusionResult(BaseModel):
    timestamp: str
    frame_number: int
    tracking_result: Optional[TrackingResult] = None
    audio_result: Optional[AudioResult] = None
    sensor_sync_state: SensorSyncState = Field(default_factory=SensorSyncState)
    modality_events: List[ModalityEvent] = Field(default_factory=list)
    fusion_score: float = 1.0
    final_incident_confidence: float = 0.0
    multimodal_anomaly_detected: bool = False
    contributing_modalities: List[str] = Field(default_factory=list)
