# Incident Intelligence Engine (IIE) Configuration Parameters
# All threshold values are centralized here without hardcoding.

# Temporal Verification Parameters
STATIONARY_TIME_THRESHOLD_SEC = 5.0      # Seconds vehicle must remain stationary to flag incident
VERIFICATION_WINDOW_FRAMES = 15          # Consecutive frames required for temporal verification
ROAD_BLOCKAGE_VEHICLE_COUNT = 3          # Stationary vehicles required for road blockage classification
CONGESTION_VEHICLE_COUNT = 6             # Active tracked vehicles threshold for traffic congestion

# Collision Analyzer Parameters
COLLISION_IOU_THRESHOLD = 0.15           # Bounding box IoU overlap ratio for potential impact
TRAJECTORY_INTERSECTION_TOLERANCE_PX = 30.0 # Pixel distance for trajectory intersection

# Confidence Engine Scoring Weights
WEIGHT_COLLISION = 30.0
WEIGHT_VEHICLE_STATIONARY = 20.0
WEIGHT_ROAD_BLOCKED = 20.0
WEIGHT_MULTIPLE_VEHICLES = 10.0
WEIGHT_TRAJECTORY_CONFLICT = 10.0
WEIGHT_AUDIO_EVENT = 10.0

MINIMUM_VERIFICATION_CONFIDENCE = 50.0   # Minimum total score required to verify incident
