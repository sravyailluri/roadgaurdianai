import cv2
import numpy as np
from datetime import datetime
from typing import List, Tuple
from app.core.vision.config import HUD_COLORS
from app.schemas.detection import DetectionResult, ObjectCount

class FrameProcessor:
    """
    OpenCV Frame Processor responsible for rendering high-visibility command center HUD overlays,
    drawing bounding boxes, class labels, confidence scores, FPS telemetry, and calculating statistics.
    """

    @staticmethod
    def calculate_statistics(detections: List[DetectionResult]) -> ObjectCount:
        stats = ObjectCount()
        vehicle_classes = {"Car", "Truck", "Bus", "Motorcycle", "Bicycle"}

        for det in detections:
            c = det.class_name
            if c == "Car":
                stats.cars += 1
            elif c == "Truck":
                stats.trucks += 1
            elif c == "Bus":
                stats.buses += 1
            elif c == "Motorcycle":
                stats.motorcycles += 1
            elif c == "Bicycle":
                stats.bicycles += 1
            elif c == "Person":
                stats.persons += 1

            if c in vehicle_classes:
                stats.total_vehicles += 1

        stats.total_objects = len(detections)
        return stats

    @staticmethod
    def draw_hud(
        frame: np.ndarray, 
        detections: List[DetectionResult], 
        fps: float = 0.0, 
        source_label: str = "LIVE FEED"
    ) -> np.ndarray:
        """
        Draws high-tech HUD bounding boxes and telemetry onto the frame.
        """
        if frame is None or frame.size == 0:
            return frame

        annotated = frame.copy()
        height, width = annotated.shape[:2]

        # Draw Bounding Boxes and Labels for each detection
        for det in detections:
            color = HUD_COLORS.get(det.class_name, HUD_COLORS["Default"])
            x1, y1, x2, y2 = det.bbox.x1, det.bbox.y1, det.bbox.x2, det.bbox.y2

            # Draw glowing double bounding box corners
            cv2.rectangle(annotated, (x1, y1), (x2, y2), color, 2)
            
            # Corner accents
            corner_len = min(15, max(5, int((x2 - x1) * 0.15)))
            cv2.line(annotated, (x1, y1), (x1 + corner_len, y1), color, 4)
            cv2.line(annotated, (x1, y1), (x1, y1 + corner_len), color, 4)
            cv2.line(annotated, (x2, y1), (x2 - corner_len, y1), color, 4)
            cv2.line(annotated, (x2, y1), (x2, y1 + corner_len), color, 4)
            cv2.line(annotated, (x1, y2), (x1 + corner_len, y2), color, 4)
            cv2.line(annotated, (x1, y2), (x1, y2 - corner_len), color, 4)
            cv2.line(annotated, (x2, y2), (x2 - corner_len, y2), color, 4)
            cv2.line(annotated, (x2, y2), (x2, y2 - corner_len), color, 4)

            # Label text & confidence
            label = f"{det.class_name.upper()} {int(det.confidence * 100)}%"
            (text_w, text_h), baseline = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.45, 1)
            
            # Label background pill
            badge_y1 = max(0, y1 - text_h - 8)
            cv2.rectangle(annotated, (x1, badge_y1), (x1 + text_w + 10, y1), color, -1)
            cv2.putText(
                annotated, 
                label, 
                (x1 + 5, y1 - 4), 
                cv2.FONT_HERSHEY_SIMPLEX, 
                0.45, 
                (0, 0, 0), 
                1, 
                cv2.LINE_AA
            )

        # Draw Command Center Top Banner HUD Overlay
        banner_height = 36
        banner = np.zeros((banner_height, width, 3), dtype=np.uint8)
        banner[:] = (12, 16, 24) # Dark #080C14 background
        
        annotated[0:banner_height, 0:width] = cv2.addWeighted(
            annotated[0:banner_height, 0:width], 0.2, banner, 0.8, 0
        )

        timestamp_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        stats = FrameProcessor.calculate_statistics(detections)

        # Left Header: Source & Status
        status_text = f"ROADGUARDIAN AI // {source_label}"
        cv2.putText(annotated, status_text, (12, 23), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (6, 182, 212), 1, cv2.LINE_AA)

        # Right Header: Telemetry (FPS, Vehicles Count, Timestamp)
        telemetry_text = f"FPS: {fps:.1f} | VEHICLES: {stats.total_vehicles} | {timestamp_str}"
        (tw, _), _ = cv2.getTextSize(telemetry_text, cv2.FONT_HERSHEY_SIMPLEX, 0.42, 1)
        cv2.putText(annotated, telemetry_text, (width - tw - 12, 23), cv2.FONT_HERSHEY_SIMPLEX, 0.42, (16, 185, 129), 1, cv2.LINE_AA)

        return annotated
