# Multimodal Incident Reasoning Engine (MIRE) Configuration

# Scene Understanding Thresholds
ROAD_BLOCKAGE_THRESHOLD_VEHICLES = 3     # Stopped vehicles count to flag blockage
CONGESTION_SPEED_THRESHOLD_MPH = 15.0     # Average speed threshold for congestion

# Collision Analyzer Parameters
TIME_TO_IMPACT_THRESHOLD_SEC = 2.5        # TTI threshold for collision risk
BBOX_INTERSECTION_THRESHOLD = 0.15         # Overlap ratio threshold

# Evidence Manager Pre/Post Roll Buffer
PRE_INCIDENT_BUFFER_SECONDS = 5.0
POST_INCIDENT_BUFFER_SECONDS = 5.0
