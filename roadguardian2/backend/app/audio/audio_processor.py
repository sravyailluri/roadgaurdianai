import numpy as np
import logging
from typing import Tuple

logger = logging.getLogger("RoadGuardian.AudioProcessor")

class AudioProcessor:
    """
    Audio stream & extracted video audio reader.
    Normalizes audio waveforms and chunks samples into analysis windows.
    """
    @staticmethod
    def process_waveform(raw_audio_bytes: bytes = None) -> np.ndarray:
        if raw_audio_bytes is None or len(raw_audio_bytes) == 0:
            # Generate ambient acoustic noise floor simulation
            return np.random.normal(0, 0.01, 16000)

        try:
            waveform = np.frombuffer(raw_audio_bytes, dtype=np.int16).astype(np.float32) / 32768.0
            return waveform
        except Exception as e:
            logger.error(f"Error processing audio bytes: {e}")
            return np.random.normal(0, 0.01, 16000)
