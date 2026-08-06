# Tracking Engine Configuration for RoadGuardian AI Phase 3

# ByteTrack Association Parameters
HIGH_CONF_THRESHOLD = 0.45       # High confidence detection threshold for Stage 1 association
LOW_CONF_THRESHOLD = 0.15        # Low confidence detection threshold for Stage 2 association
IOU_THRESHOLD_STAGE1 = 0.30      # IoU matching threshold for high confidence detections
IOU_THRESHOLD_STAGE2 = 0.20      # IoU matching threshold for low confidence recovery
MAX_LOST_FRAMES = 30             # Maximum frames a track remains in LOST state before EXITED

# Stationary Object Detection Parameters
STATIONARY_FRAME_WINDOW = 30     # Number of frames to evaluate movement (1 second @ 30 FPS)
STATIONARY_DISTANCE_THRESHOLD = 12.0 # Maximum centroid displacement (pixels) to qualify as STATIONARY

# Virtual Highway Lane Definitions (Normalized 0.0 - 1.0 frame width percentages)
HIGHWAY_LANES = {
    "Shoulder": (0.0, 0.20),
    "Lane 1 (Left)": (0.20, 0.45),
    "Lane 2 (Center)": (0.45, 0.72),
    "Lane 3 (Right)": (0.72, 1.0)
}

# State Colors for Visualizer (BGR format)
STATE_COLORS = {
    "NEW": (245, 158, 11),        # Amber #F59E0B
    "MOVING": (212, 182, 6),      # Cyan #06B6D4
    "STATIONARY": (16, 185, 129), # Emerald #10B981
    "LOST": (100, 116, 139),      # Slate #64748B
    "EXITED": (239, 68, 68)       # Red #EF4444
}

# Maximum trajectory points stored per track
MAX_TRAJECTORY_POINTS = 40

# Cross-Camera & Blind Spot Tracking Parameters
CROSS_CAMERA_MATCH_WINDOW_SEC = 60.0    # Time window to pair tracks across adjacent cameras
BLIND_SPOT_TIMEOUT_SEC = 30.0           # Timeout past expected arrival time before generating Potential Missing Vehicle Event
DEFAULT_HIGHWAY_SPEED_KMH = 80.0        # Default expected travel speed on highway segment

