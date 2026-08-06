from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class VehicleBase(BaseModel):
    track_id: str
    camera: str
    status: str = "NORMAL"

class VehicleCreate(VehicleBase):
    pass

class VehicleResponse(VehicleBase):
    id: int
    entry_time: Optional[datetime] = None
    exit_time: Optional[datetime] = None

    class Config:
        from_attributes = True
