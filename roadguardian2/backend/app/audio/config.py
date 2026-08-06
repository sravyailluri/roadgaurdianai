# Audio Engine Configuration for RoadGuardian AI

AUDIO_SAMPLE_RATE = 16000          # Default audio sampling rate in Hz
AUDIO_CHANNELS = 1                 # Mono audio processing
AUDIO_WINDOW_SECONDS = 2.0         # Audio analysis window duration in seconds

# Audio Event Categories
SUPPORTED_AUDIO_EVENTS = [
    "Crash",
    "Tire Screech",
    "Horn",
    "Explosion",
    "Human Scream",
    "Glass Breaking",
    "Smoke Alarm"
]

# Audio Confidence Threshold
DEFAULT_AUDIO_CONF_THRESHOLD = 0.50

# Decibel Thresholds
CRITICAL_DECIBEL_THRESHOLD = 85.0  # dB threshold for loud noise anomalies
