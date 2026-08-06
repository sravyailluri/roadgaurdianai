from abc import ABC, abstractmethod
from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any
from datetime import datetime

class ModalityEvent(BaseModel):
    """
    Standardized Event representation for any perception modality.
    """
    event_id: str
    modality_type: str  # "VISUAL", "AUDIO", "ENVIRONMENTAL"
    event_name: str     # "YOLO_DETECTION", "BYTETRACK_STATIONARY", "CROSS_CAMERA_MISSING", "CRASH_SOUND", "HORN", "EMERGENCY_SIREN", "SMOKE_DETECTION", "FIRE_DETECTION", "WEATHER_HAZARD"
    confidence: float   # 0.0 to 1.0
    timestamp: str
    camera_id: Optional[str] = None
    metadata: Dict[str, Any] = Field(default_factory=dict)

class BaseModalityAdapter(ABC):
    """
    Abstract Interface for Modular Sensor Adapters in Multimodal Fusion Architecture.
    """
    @property
    @abstractmethod
    def modality_name(self) -> str:
        pass

    @abstractmethod
    def process_input(self, raw_input: Any) -> List[ModalityEvent]:
        """
        Transforms raw modality sensor payload into standardized List[ModalityEvent].
        """
        pass

class VisualModalityAdapter(BaseModalityAdapter):
    @property
    def modality_name(self) -> str:
        return "VISUAL"

    def process_input(self, raw_input: Any) -> List[ModalityEvent]:
        events = []
        ts = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        
        # Expecting raw_input dict or object with vision metrics
        if isinstance(raw_input, dict):
            if raw_input.get("yolo_detected"):
                events.append(ModalityEvent(
                    event_id=f"VIS-YOLO-{raw_input.get('frame_number', 0)}",
                    modality_type="VISUAL",
                    event_name="YOLO_DETECTION",
                    confidence=raw_input.get("yolo_confidence", 0.90),
                    timestamp=ts,
                    camera_id=raw_input.get("camera_id", "CAM-02")
                ))
            if raw_input.get("stationary_count", 0) > 0:
                events.append(ModalityEvent(
                    event_id=f"VIS-BYTE-{raw_input.get('frame_number', 0)}",
                    modality_type="VISUAL",
                    event_name="BYTETRACK_STATIONARY",
                    confidence=0.85,
                    timestamp=ts,
                    camera_id=raw_input.get("camera_id", "CAM-02")
                ))
            if raw_input.get("cross_camera_missing"):
                events.append(ModalityEvent(
                    event_id=f"VIS-XC-{raw_input.get('global_vehicle_id', 'GV-000')}",
                    modality_type="VISUAL",
                    event_name="CROSS_CAMERA_MISSING",
                    confidence=0.88,
                    timestamp=ts,
                    camera_id=raw_input.get("camera_id", "CAM-02")
                ))
        return events

class AudioModalityAdapter(BaseModalityAdapter):
    @property
    def modality_name(self) -> str:
        return "AUDIO"

    def process_input(self, raw_input: Any) -> List[ModalityEvent]:
        events = []
        ts = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        if isinstance(raw_input, dict):
            if raw_input.get("crash_sound_detected"):
                events.append(ModalityEvent(
                    event_id=f"AUD-CRASH-{ts}",
                    modality_type="AUDIO",
                    event_name="CRASH_SOUND",
                    confidence=raw_input.get("crash_sound_confidence", 0.92),
                    timestamp=ts,
                    camera_id=raw_input.get("camera_id", "CAM-02")
                ))
            if raw_input.get("siren_detected"):
                events.append(ModalityEvent(
                    event_id=f"AUD-SIREN-{ts}",
                    modality_type="AUDIO",
                    event_name="EMERGENCY_SIREN",
                    confidence=0.90,
                    timestamp=ts,
                    camera_id=raw_input.get("camera_id", "CAM-02")
                ))
        return events

class EnvironmentalModalityAdapter(BaseModalityAdapter):
    @property
    def modality_name(self) -> str:
        return "ENVIRONMENTAL"

    def process_input(self, raw_input: Any) -> List[ModalityEvent]:
        events = []
        ts = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        if isinstance(raw_input, dict):
            if raw_input.get("smoke_detected"):
                events.append(ModalityEvent(
                    event_id=f"ENV-SMOKE-{ts}",
                    modality_type="ENVIRONMENTAL",
                    event_name="SMOKE_DETECTION",
                    confidence=0.86,
                    timestamp=ts,
                    camera_id=raw_input.get("camera_id", "CAM-02")
                ))
        return events
