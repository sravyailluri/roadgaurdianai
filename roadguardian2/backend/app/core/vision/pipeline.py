import cv2
import base64
import time
import logging
import numpy as np
from typing import List, Tuple, Generator, Dict
from PIL import Image

from app.core.vision.detector import YOLODetector
from app.core.vision.camera_manager import CameraStreamManager
from app.core.vision.video_processor import VideoProcessor
from app.core.tracking.visualizer import TrackingVisualizer
from app.core.tracking.tracking_models import TrackingResult
from app.schemas.detection import DetectionResult, ImageAnalysisResponse, VideoAnalysisResponse, ObjectCount

logger = logging.getLogger("RoadGuardian.VisionEngine")

class VisionEngine:
    """
    Vision Perception & Tracking Layer for RoadGuardian AI Phase 3.
    Executes YOLO object detection and automatically pipes detections into the ByteTrack Tracking Engine.
    """
    def __init__(self):
        self.detector = YOLODetector()
        logger.info("VisionEngine with ByteTrack integration initialized.")

    def detect(self, frame: np.ndarray, frame_number: int = 0) -> Tuple[np.ndarray, List[DetectionResult]]:
        """
        CORE UNIFIED PERCEPTION PIPELINE.
        Returns raw YOLO detection results.
        """
        if frame is None or frame.size == 0:
            return frame, []

        detections = self.detector.detect_frame(frame, frame_number=frame_number)
        return frame, detections

    def process_image_tracking(self, image_bytes: bytes) -> Dict:
        """
        Processes image, runs YOLO detection + ByteTrack tracking, and returns tracking results & HUD image.
        """
        from app.core.tracking.track_manager import tracking_engine

        start_time = time.time()
        np_arr = np.frombuffer(image_bytes, np.uint8)
        frame = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

        if frame is None:
            raise ValueError("Invalid image file payload")

        h, w = frame.shape[:2]

        # 1. Run Detection
        _, detections = self.detect(frame, frame_number=1)

        # 2. Run ByteTrack Tracking
        active_tracks, events = tracking_engine.track_frame(detections, frame_number=1, frame_width=w)
        tracking_result = tracking_engine.compute_result_schema(active_tracks, events, frame_number=1)

        # 3. Draw Tracking HUD
        annotated_frame = TrackingVisualizer.draw_tracking_hud(frame, active_tracks, fps=0.0, source_label="IMAGE TRACKING")

        # 4. Base64 encode
        _, buffer = cv2.imencode('.jpg', annotated_frame)
        base64_str = base64.b64encode(buffer).decode('utf-8')

        processing_time = round((time.time() - start_time) * 1000, 2)

        return {
            "annotated_image_base64": f"data:image/jpeg;base64,{base64_str}",
            "tracking_result": tracking_result,
            "processing_time_ms": processing_time
        }

    def process_video_tracking(self, input_video_path: str, output_video_path: str) -> VideoAnalysisResponse:
        """
        Video processing with ByteTrack trajectory & state tracking.
        """
        from app.core.tracking.track_manager import tracking_engine

        def _pipeline_tracking_wrapper(frame, frame_number=0, fps=0.0, source_label="TRACKED VIDEO"):
            h, w = frame.shape[:2]
            _, detections = self.detect(frame, frame_number=frame_number)
            active_tracks, events = tracking_engine.track_frame(detections, frame_number=frame_number, frame_width=w)
            annotated = TrackingVisualizer.draw_tracking_hud(frame, active_tracks, fps=fps, source_label=source_label)
            return annotated, detections

        return VideoProcessor.process_video_file(input_video_path, output_video_path, _pipeline_tracking_wrapper)

    def process_webcam_tracking(self, camera_index: int = 0) -> Generator[bytes, None, None]:
        """
        Live Webcam MJPEG Stream with ByteTrack tracking overlay.
        """
        from app.core.tracking.track_manager import tracking_engine

        def _stream_tracking_wrapper(frame, current_fps=0.0, source_label="WEBCAM TRACKING"):
            h, w = frame.shape[:2]
            _, detections = self.detect(frame)
            active_tracks, events = tracking_engine.track_frame(detections, frame_width=w)
            return TrackingVisualizer.draw_tracking_hud(frame, active_tracks, fps=current_fps, source_label=source_label)

        return CameraStreamManager.generate_mjpeg_stream(camera_index, _stream_tracking_wrapper, source_label="WEBCAM 0")

    def process_rtsp_tracking(self, rtsp_url: str) -> Generator[bytes, None, None]:
        """
        Live RTSP Stream with ByteTrack tracking overlay.
        """
        from app.core.tracking.track_manager import tracking_engine

        def _stream_tracking_wrapper(frame, current_fps=0.0, source_label="RTSP TRACKING"):
            h, w = frame.shape[:2]
            _, detections = self.detect(frame)
            active_tracks, events = tracking_engine.track_frame(detections, frame_width=w)
            return TrackingVisualizer.draw_tracking_hud(frame, active_tracks, fps=current_fps, source_label=source_label)

        return CameraStreamManager.generate_mjpeg_stream(rtsp_url, _stream_tracking_wrapper, source_label="RTSP CAM")

# Singleton VisionEngine instance
vision_engine = VisionEngine()
