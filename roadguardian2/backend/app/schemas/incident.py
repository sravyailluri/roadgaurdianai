from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.schemas.camera import CameraResponse

class IncidentBase(BaseModel):
    camera_id: int
    severity: str = "MEDIUM"
    confidence: float = 0.85
    status: str = "UNVERIFIED"
    description: Optional[str] = None

class IncidentCreate(IncidentBase):
    pass

class IncidentUpdate(BaseModel):
    severity: Optional[str] = None
    confidence: Optional[float] = None
    status: Optional[str] = None
    description: Optional[str] = None

class IncidentResponse(IncidentBase):
    id: int
    timestamp: Optional[datetime] = None
    camera: Optional[CameraResponse] = None

    class Config:
        from_attributes = True
