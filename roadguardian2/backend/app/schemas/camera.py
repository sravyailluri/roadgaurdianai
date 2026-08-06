from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class CameraBase(BaseModel):
    camera_name: str
    location: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    status: str = "ACTIVE"
    stream_url: Optional[str] = None

class CameraCreate(CameraBase):
    pass

class CameraResponse(CameraBase):
    id: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
