import os

# Target COCO class ID mapping strictly allowed for RoadGuardian AI Phase 2
TARGET_CLASSES = {
    0: "Person",
    1: "Bicycle",
    2: "Car",
    3: "Motorcycle",
    5: "Bus",
    7: "Truck"
}

# Color palette for HUD bounding boxes (BGR format for OpenCV)
HUD_COLORS = {
    "Car": (212, 182, 6),        # Cyan #06B6D4
    "Truck": (129, 185, 16),     # Emerald #10B981
    "Bus": (235, 150, 20),       # Blue/Cyan Accent
    "Motorcycle": (11, 158, 245), # Amber #F59E0B
    "Bicycle": (255, 191, 0),    # Bright Amber
    "Person": (68, 68, 239),     # Danger Red #EF4444
    "Default": (200, 200, 200)
}

# Detection confidence threshold
DEFAULT_CONFIDENCE_THRESHOLD = 0.35

# Model weight configuration
PRIMARY_MODEL = "yolo11n.pt"
FALLBACK_MODEL = "yolov8n.pt"

WEIGHTS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "weights")
os.makedirs(WEIGHTS_DIR, exist_ok=True)
