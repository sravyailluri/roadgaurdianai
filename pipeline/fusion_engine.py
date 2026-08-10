from __future__ import annotations

from datetime import datetime, timezone
from typing import Any, Dict, Optional

import torch
from torch.nn import functional as F

from models.audio_classifier import HighwayAudioDetector
from utils.alert_system import AlertPayload, EmergencyAlertDispatcher


class AccidentDetectionPipeline:
    """Multi-modal accident detection with late fusion and alert dispatching."""

    def __init__(
        self,
        audio_model: Optional[HighwayAudioDetector] = None,
        dispatcher: Optional[EmergencyAlertDispatcher] = None,
        device: Optional[torch.device] = None,
    ) -> None:
        self.device = device or torch.device("cpu")
        self.audio_model = (audio_model or HighwayAudioDetector()).to(self.device)
        self.audio_model.eval()
        self.dispatcher = dispatcher or EmergencyAlertDispatcher()

    @torch.no_grad()
    def evaluate_stream(
        self,
        raw_audio: torch.Tensor,
        visual_confidence: float,
        camera_id: str,
        timestamp: Optional[datetime] = None,
    ) -> Dict[str, Any]:
        visual_score = self._clamp_probability(visual_confidence)
        audio_tensor = self._prepare_audio(raw_audio)
        logits = self.audio_model(audio_tensor)
        probabilities = F.softmax(logits, dim=-1)

        crash_probability = float(probabilities[0, 1].item())
        skid_probability = float(probabilities[0, 2].item())
        audio_anomaly_score = self._clamp_probability(max(crash_probability, skid_probability))
        fused_score = self._clamp_probability((visual_score * 0.6) + (audio_anomaly_score * 0.4))
        action_required = bool(
            fused_score >= 0.70 or visual_score >= 0.88 or audio_anomaly_score >= 0.85
        )
        alert_level = "critical" if action_required else "normal"

        detection_data = {
            "timestamp": (timestamp or datetime.now(timezone.utc)).isoformat(),
            "vision_score": visual_score,
            "audio_score": audio_anomaly_score,
            "fused_score": fused_score,
            "alert_level": alert_level,
            "action_required": action_required,
        }
        alert: AlertPayload = self.dispatcher.dispatch_alert(camera_id, detection_data)

        return {
            "camera_id": camera_id,
            "timestamp": detection_data["timestamp"],
            "vision_score": visual_score,
            "audio_logits": logits.detach().cpu(),
            "audio_probabilities": probabilities.detach().cpu(),
            "crash_probability": crash_probability,
            "skid_probability": skid_probability,
            "audio_anomaly_score": audio_anomaly_score,
            "fused_score": fused_score,
            "action_required": action_required,
            "alert": alert.model_dump(),
        }

    def _prepare_audio(self, raw_audio: torch.Tensor) -> torch.Tensor:
        if not isinstance(raw_audio, torch.Tensor):
            raw_audio = torch.as_tensor(raw_audio, dtype=torch.float32)
        raw_audio = raw_audio.to(dtype=torch.float32, device=self.device)
        if raw_audio.ndim == 1:
            raw_audio = raw_audio.unsqueeze(0).unsqueeze(0)
        elif raw_audio.ndim == 2:
            raw_audio = raw_audio.unsqueeze(1)
        if raw_audio.ndim != 3 or raw_audio.shape[1] != 1:
            raise ValueError("raw_audio must be a 1D waveform or [batch, 1, samples] tensor")
        if raw_audio.shape[-1] < 16000:
            raw_audio = F.pad(raw_audio, (0, 16000 - raw_audio.shape[-1]))
        elif raw_audio.shape[-1] > 16000:
            raw_audio = raw_audio[..., :16000]
        mean = raw_audio.mean(dim=-1, keepdim=True)
        std = raw_audio.std(dim=-1, keepdim=True).clamp_min(1e-6)
        raw_audio = (raw_audio - mean) / std
        peak = raw_audio.abs().amax(dim=-1, keepdim=True).clamp_min(1.0)
        return raw_audio / peak

    @staticmethod
    def _clamp_probability(value: float) -> float:
        return max(0.0, min(1.0, float(value)))
