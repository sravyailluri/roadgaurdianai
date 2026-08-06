from pydantic import BaseModel, Field
from typing import List, Optional

class BoundingBox(BaseModel):
    x1: int
    y1: int
    x2: int
    y2: int

class DetectionResult(BaseModel):
    class_name: str
    confidence: float
    bbox: BoundingBox
    timestamp: str
    frame_number: Optional[int] = 0

class ObjectCount(BaseModel):
    cars: int = 0
    trucks: int = 0
    buses: int = 0
    motorcycles: int = 0
    bicycles: int = 0
    persons: int = 0
    total_vehicles: int = 0
    total_objects: int = 0

class ImageAnalysisResponse(BaseModel):
    annotated_image_base64: str
    detections: List[DetectionResult]
    statistics: ObjectCount
    processing_time_ms: float

class VideoAnalysisResponse(BaseModel):
    message: str
    filename: str
    processed_video_url: str
    total_frames: int
    processed_fps: float
    statistics: ObjectCount
