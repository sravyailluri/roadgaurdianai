from __future__ import annotations

import json
import logging
from datetime import datetime, timezone
from typing import Any, Dict, Optional

from pydantic import BaseModel, Field, field_validator


class AlertPayload(BaseModel):
    timestamp: str
    camera_id: str = Field(min_length=1)
    vision_score: float = Field(ge=0.0, le=1.0)
    audio_score: float = Field(ge=0.0, le=1.0)
    fused_score: float = Field(ge=0.0, le=1.0)
    alert_level: str = Field(min_length=1)
    action_required: bool

    @field_validator("timestamp", mode="before")
    @classmethod
    def ensure_timestamp(cls, value: Any) -> str:
        if isinstance(value, datetime):
            return value.astimezone(timezone.utc).isoformat()
        value_str = str(value)
        try:
            return datetime.fromisoformat(value_str).astimezone(timezone.utc).isoformat()
        except ValueError:
            return value_str


class _JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        if isinstance(record.msg, dict):
            payload = record.msg
        else:
            payload = {
                "message": record.getMessage(),
                "level": record.levelname,
            }
        return json.dumps(payload, ensure_ascii=False)


class EmergencyAlertDispatcher:
    def __init__(self, logger: Optional[logging.Logger] = None) -> None:
        self.logger = logger or logging.getLogger("highway_accident_detector.alerts")
        if not self.logger.handlers:
            handler = logging.StreamHandler()
            handler.setFormatter(_JsonFormatter())
            self.logger.addHandler(handler)
        self.logger.setLevel(logging.INFO)
        self.logger.propagate = False

    def dispatch_alert(self, location_id: str, detection_data: Dict[str, Any]) -> AlertPayload:
        payload = AlertPayload(
            timestamp=detection_data.get("timestamp", datetime.now(timezone.utc).isoformat()),
            camera_id=str(location_id),
            vision_score=float(detection_data.get("vision_score", 0.0)),
            audio_score=float(detection_data.get("audio_score", 0.0)),
            fused_score=float(detection_data.get("fused_score", 0.0)),
            alert_level=str(detection_data.get("alert_level", "normal")),
            action_required=bool(detection_data.get("action_required", False)),
        )

        log_payload = payload.model_dump()
        if payload.action_required:
            self.logger.warning(log_payload)
        else:
            self.logger.info(log_payload)
        return payload
