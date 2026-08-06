from app.core.tracking.tracking_models import TrackingResult
from app.audio.audio_models import AudioResult

class FusionRules:
    """
    Pure sensor fusion correlation rules.
    Correlates spatial-temporal visual tracking signals with acoustic event signals.
    """
    @staticmethod
    def evaluate_sensor_correlation(tracking_result: TrackingResult, audio_result: AudioResult) -> Tuple[float, bool]:
        fusion_score = 1.0
        multimodal_anomaly = False

        # Visual anomaly signal (e.g. stationary vehicles or sudden track changes)
        has_visual_stationary = tracking_result.stationary_count > 0
        
        # Audio anomaly signal (critical sound event detected)
        has_audio_critical = audio_result.has_critical_audio

        if has_visual_stationary and has_audio_critical:
            fusion_score = 1.8  # Strong cross-modal correlation
            multimodal_anomaly = True
        elif has_audio_critical or has_visual_stationary:
            fusion_score = 1.3
            multimodal_anomaly = True

        return fusion_score, multimodal_anomaly
