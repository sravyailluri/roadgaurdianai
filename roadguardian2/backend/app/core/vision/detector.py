import os
import logging
from datetime import datetime
from typing import List, Tuple
import numpy as np

from app.core.vision.config import (
    TARGET_CLASSES, 
    DEFAULT_CONFIDENCE_THRESHOLD, 
    PRIMARY_MODEL, 
    FALLBACK_MODEL, 
    WEIGHTS_DIR
)
from app.schemas.detection import DetectionResult, BoundingBox

logger = logging.getLogger("RoadGuardian.VisionDetector")

class YOLODetector:
    """
    YOLO Object Detector wrapping Ultralytics YOLOv11 (fallback to YOLOv8).
    Strictly filters detections to Car, Truck, Bus, Motorcycle, Bicycle, and Person.
    """
    def __init__(self, model_name: str = PRIMARY_MODEL):
        self.model = None
        self.confidence_threshold = DEFAULT_CONFIDENCE_THRESHOLD
        self._load_model(model_name)

    def _load_model(self, preferred_model: str):
        try:
            from ultralytics import YOLO
            
            # Check local weights dir or default name
            model_path = os.path.join(WEIGHTS_DIR, preferred_model)
            if not os.path.exists(model_path):
                model_path = preferred_model

            logger.info(f"Loading YOLO Model: {preferred_model}...")
            self.model = YOLO(model_path)
            logger.info(f"YOLO Model '{preferred_model}' loaded successfully.")
        except Exception as e:
            logger.warning(f"Failed to load primary model '{preferred_model}': {e}")
            if preferred_model != FALLBACK_MODEL:
                try:
                    from ultralytics import YOLO
                    logger.info(f"Attempting fallback model '{FALLBACK_MODEL}'...")
                    self.model = YOLO(FALLBACK_MODEL)
                    logger.info(f"Fallback YOLO Model '{FALLBACK_MODEL}' loaded successfully.")
                except Exception as fallback_err:
                    logger.error(f"Fallback YOLO model loading failed: {fallback_err}")
                    self.model = None

    def detect_frame(self, frame: np.ndarray, frame_number: int = 0) -> List[DetectionResult]:
        """
        Runs YOLO inference on a single BGR image frame.
        Filters strictly by TARGET_CLASSES and confidence threshold.
        Returns a list of structured DetectionResult objects.
        """
        if self.model is None or frame is None or frame.size == 0:
            return []

        try:
            # Perform inference with target class list filter
            allowed_class_ids = list(TARGET_CLASSES.keys())
            results = self.model.predict(
                source=frame,
                classes=allowed_class_ids,
                conf=self.confidence_threshold,
                verbose=False
            )

            detections: List[DetectionResult] = []
            timestamp_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S.%f")[:-3]

            for result in results:
                boxes = result.boxes
                for box in boxes:
                    class_id = int(box.cls[0].item())
                    confidence = float(box.conf[0].item())
                    
                    if class_id in TARGET_CLASSES:
                        class_name = TARGET_CLASSES[class_id]
                        xyxy = box.xyxy[0].cpu().numpy().astype(int)
                        
                        bbox = BoundingBox(
                            x1=int(xyxy[0]),
                            y1=int(xyxy[1]),
                            x2=int(xyxy[2]),
                            y2=int(xyxy[3])
                        )

                        detections.append(DetectionResult(
                            class_name=class_name,
                            confidence=round(confidence, 3),
                            bbox=bbox,
                            timestamp=timestamp_str,
                            frame_number=frame_number
                        ))

            return detections
        except Exception as e:
            logger.error(f"Error during YOLO detection: {e}")
            return []
