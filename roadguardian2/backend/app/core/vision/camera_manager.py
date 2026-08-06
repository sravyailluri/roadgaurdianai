import cv2
import time
import logging
import threading
from typing import Generator
import numpy as np

logger = logging.getLogger("RoadGuardian.CameraManager")

class CameraStreamManager:
    """
    Manages live camera streams (Webcam index 0 or RTSP URLs) using OpenCV VideoCapture.
    Executes frame-by-frame inference using the provided detection callback and yields
    multipart MJPEG frames for real-time video streaming.
    """

    @staticmethod
    def generate_mjpeg_stream(
        stream_source, 
        detect_fn, 
        source_label: str = "LIVE FEED"
    ) -> Generator[bytes, None, None]:
        """
        Generator function yielding MJPEG multipart byte streams.
        """
        cap = cv2.VideoCapture(stream_source)
        if not cap.isOpened():
            logger.error(f"Failed to open video capture source: {stream_source}")
            # Yield error placeholder frame
            error_frame = np.zeros((480, 640, 3), dtype=np.uint8)
            cv2.putText(error_frame, f"STREAM ERROR: Unable to connect to {source_label}", (40, 240),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 255), 2)
            _, encoded = cv2.imencode('.jpg', error_frame)
            yield (b'--frame\r\n'
                   b'Content-Type: image/jpeg\r\n\r\n' + encoded.tobytes() + b'\r\n')
            return

        fps_counter = 0
        start_time = time.time()
        current_fps = 0.0

        try:
            while cap.isOpened():
                success, frame = cap.read()
                if not success:
                    logger.warning(f"Frame capture failed for source: {stream_source}")
                    time.sleep(0.03)
                    continue

                fps_counter += 1
                elapsed = time.time() - start_time
                if elapsed >= 1.0:
                    current_fps = fps_counter / elapsed
                    fps_counter = 0
                    start_time = time.time()

                # Call unified detection & HUD drawing function
                annotated_frame = detect_fn(frame, current_fps=current_fps, source_label=source_label)

                # Encode to JPEG
                ret, buffer = cv2.imencode('.jpg', annotated_frame, [int(cv2.IMWRITE_JPEG_QUALITY), 80])
                if not ret:
                    continue

                frame_bytes = buffer.tobytes()
                yield (b'--frame\r\n'
                       b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n')
        except Exception as e:
            logger.error(f"Exception during stream generation: {e}")
        finally:
            cap.release()
            logger.info(f"Released video capture for: {stream_source}")
