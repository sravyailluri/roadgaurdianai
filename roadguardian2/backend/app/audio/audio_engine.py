import logging
from datetime import datetime
from app.audio.audio_processor import AudioProcessor
from app.audio.feature_extractor import AudioFeatureExtractor
from app.audio.audio_classifier import AudioClassifier
from app.audio.audio_models import AudioResult

logger = logging.getLogger("RoadGuardian.AudioEngine")

class AudioEngine:
    """
    Independent Audio Engine for RoadGuardian AI.
    Processes audio streams, extracts acoustic features, and produces AudioResult objects.
    """
    def __init__(self):
        logger.info("AudioEngine initialized independently from Vision Engine.")

    def process_audio_stream(self, audio_bytes: bytes = None, timestamp: str = None) -> AudioResult:
        if timestamp is None:
            timestamp = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        waveform = AudioProcessor.process_waveform(audio_bytes)
        features = AudioFeatureExtractor.extract_features(waveform)
        events = AudioClassifier.classify_features(features, timestamp=timestamp)

        has_critical = any(e.event_type.value in ["Crash", "Tire Screech", "Explosion"] for e in events)

        return AudioResult(
            timestamp=timestamp,
            sample_rate=16000,
            detected_events=events,
            ambient_noise_db=features.get("energy_db", 55.0),
            has_critical_audio=has_critical,
            dominant_frequency_hz=440.0
        )

# Singleton instance
audio_engine = AudioEngine()
