from pydantic import BaseModel
from typing import List, Optional
from enum import Enum

class AudioEventType(str, Enum):
    CRASH = "Crash"
    TIRE_SCREECH = "Tire Screech"
    HORN = "Horn"
    EXPLOSION = "Explosion"
    HUMAN_SCREAM = "Human Scream"
    GLASS_BREAKING = "Glass Breaking"
    SMOKE_ALARM = "Smoke Alarm"

class AudioEvent(BaseModel):
    event_type: AudioEventType
    confidence: float
    timestamp: str
    decibels: float
    duration_sec: float = 1.0

class AudioResult(BaseModel):
    timestamp: str
    sample_rate: int = 16000
    detected_events: List[AudioEvent] = []
    ambient_noise_db: float = 55.0
    has_critical_audio: bool = False
    dominant_frequency_hz: Optional[float] = 440.0
