import os
import cv2
import time
import logging
from typing import Tuple, Dict, Any
from app.core.vision.frame_processor import FrameProcessor
from app.schemas.detection import ObjectCount, VideoAnalysisResponse

logger = logging.getLogger("RoadGuardian.VideoProcessor")

class VideoProcessor:
    """
    Processes video files frame-by-frame, runs detection, draws HUD overlays,
    and writes out an annotated MP4 video file.
    """

    @staticmethod
    def process_video_file(
        input_video_path: str,
        output_video_path: str,
        detect_fn
    ) -> VideoAnalysisResponse:
        cap = cv2.VideoCapture(input_video_path)
        if not cap.isOpened():
            raise ValueError(f"Could not open input video file: {input_video_path}")

        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

        if width <= 0 or height <= 0:
            width, height = 1280, 720

        # Try multiple fourcc codecs for max compatibility across Windows/OpenCV builds
        codecs_to_try = ['mp4v', 'avc1', 'H264', 'XVID', 'MJPG']
        out = None

        for codec in codecs_to_try:
            try:
                fourcc = cv2.VideoWriter_fourcc(*codec)
                writer = cv2.VideoWriter(output_video_path, fourcc, fps, (width, height))
                if writer.isOpened():
                    out = writer
                    logger.info(f"VideoProcessor: Initialized VideoWriter using codec '{codec}'")
                    break
            except Exception as e:
                logger.warning(f"Codec '{codec}' initialization failed: {e}")

        if out is None or not out.isOpened():
            fourcc = cv2.VideoWriter_fourcc(*'mp4v')
            out = cv2.VideoWriter(output_video_path, fourcc, fps, (width, height))

        # Store per-frame detections to calculate accurate & precise object statistics
        frame_detections_history = []
        frame_index = 0
        start_time = time.time()

        try:
            while cap.isOpened():
                ret, frame = cap.read()
                if not ret or frame is None or frame.size == 0:
                    break

                frame_index += 1

                # Resize frame if dimensions mismatch writer setup
                fh, fw = frame.shape[:2]
                if fw != width or fh != height:
                    frame = cv2.resize(frame, (width, height))

                # Execute unified detection & tracking
                annotated_frame, frame_dets = detect_fn(frame, frame_number=frame_index, fps=fps, source_label="OFFLINE VIDEO")
                out.write(annotated_frame)
                frame_detections_history.append(frame_dets)

        except Exception as err:
            logger.error(f"Error during frame processing: {err}")
            if frame_index == 0:
                raise err
        finally:
            cap.release()
            if out:
                out.release()

        processing_time = time.time() - start_time
        processed_fps = round(frame_index / max(0.001, processing_time), 2)

        # Calculate accurate & precise vehicle counts across video frames (peak simultaneous detections per class)
        max_cars = 0
        max_trucks = 0
        max_buses = 0
        max_motorcycles = 0
        max_bicycles = 0
        max_persons = 0

        for frame_dets in frame_detections_history:
            f_stats = FrameProcessor.calculate_statistics(frame_dets)
            max_cars = max(max_cars, f_stats.cars)
            max_trucks = max(max_trucks, f_stats.trucks)
            max_buses = max(max_buses, f_stats.buses)
            max_motorcycles = max(max_motorcycles, f_stats.motorcycles)
            max_bicycles = max(max_bicycles, f_stats.bicycles)
            max_persons = max(max_persons, f_stats.persons)

        total_v = max_cars + max_trucks + max_buses + max_motorcycles + max_bicycles
        total_o = total_v + max_persons

        aggregate_stats = ObjectCount(
            cars=max_cars,
            trucks=max_trucks,
            buses=max_buses,
            motorcycles=max_motorcycles,
            bicycles=max_bicycles,
            persons=max_persons,
            total_vehicles=total_v,
            total_objects=total_o
        )

        filename = os.path.basename(output_video_path)
        video_url = f"/static/uploads/{filename}"

        return VideoAnalysisResponse(
            message="Video processing completed successfully",
            filename=filename,
            processed_video_url=video_url,
            total_frames=frame_index,
            processed_fps=processed_fps,
            statistics=aggregate_stats
        )
