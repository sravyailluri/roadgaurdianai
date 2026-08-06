from fastapi import APIRouter, Query, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from app.core.vision import vision_engine

router = APIRouter()

class RTSPRequest(BaseModel):
    rtsp_url: str

@router.get("/webcam")
def live_webcam_stream():
    """
    GET /api/live/webcam
    Opens webcam stream, runs YOLO detection + ByteTrack tracking,
    and returns continuous MJPEG stream.
    """
    try:
        stream_generator = vision_engine.process_webcam_tracking(camera_index=0)
        return StreamingResponse(
            stream_generator,
            media_type="multipart/x-mixed-replace; boundary=frame"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Webcam tracking stream failed: {str(e)}")

@router.get("/rtsp/stream")
def live_rtsp_stream(url: str = Query(..., description="RTSP camera stream URL")):
    """
    GET /api/live/rtsp/stream?url=rtsp://...
    Connects to RTSP URL, runs YOLO detection + ByteTrack tracking, and returns MJPEG stream.
    """
    try:
        stream_generator = vision_engine.process_rtsp_tracking(url)
        return StreamingResponse(
            stream_generator,
            media_type="multipart/x-mixed-replace; boundary=frame"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"RTSP tracking stream failed: {str(e)}")

@router.post("/rtsp")
def create_rtsp_stream(payload: RTSPRequest):
    if not payload.rtsp_url:
        raise HTTPException(status_code=400, detail="rtsp_url field is required")
    
    return {
        "message": "RTSP tracking stream ready",
        "rtsp_url": payload.rtsp_url,
        "mjpeg_stream_url": f"/api/live/rtsp/stream?url={payload.rtsp_url}"
    }
