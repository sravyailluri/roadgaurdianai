import math
from typing import List, Tuple
from app.core.tracking.config import MAX_TRAJECTORY_POINTS
from app.core.tracking.tracking_models import TrajectoryPoint

class TrajectoryManager:
    """
    Manages historical trajectory points for tracked objects and calculates velocity estimates.
    """
    def __init__(self):
        self.trajectory_history: List[TrajectoryPoint] = []

    def add_point(self, x: int, y: int, timestamp: str, frame_number: int):
        self.trajectory_history.append(TrajectoryPoint(
            x=x,
            y=y,
            timestamp=timestamp,
            frame_number=frame_number
        ))
        if len(self.trajectory_history) > MAX_TRAJECTORY_POINTS:
            self.trajectory_history.pop(0)

    def calculate_velocity(self, fps: float = 30.0) -> float:
        """
        Calculates velocity estimate in estimated MPH (scaled from pixel displacement over time).
        """
        if len(self.trajectory_history) < 3:
            return 0.0

        p1 = self.trajectory_history[-3]
        p2 = self.trajectory_history[-1]
        
        frame_diff = max(1, p2.frame_number - p1.frame_number)
        pixel_distance = math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2)

        # Scale factor: 1 pixel ~ 0.05 meters on highway perspective, convert to MPH
        meters_per_pixel = 0.05
        meters_traveled = pixel_distance * meters_per_pixel
        time_elapsed = frame_diff / max(1.0, fps)
        
        if time_elapsed <= 0:
            return 0.0

        mps = meters_traveled / time_elapsed
        mph = round(mps * 2.23694, 1)  # Convert m/s to MPH
        return min(120.0, mph)          # Cap maximum reasonable highway speed

    def calculate_displacement(self, window_size: int = 30) -> float:
        """
        Calculates total centroid displacement over the last N frames.
        Used for stationary detection.
        """
        if len(self.trajectory_history) < 2:
            return 0.0

        subset = self.trajectory_history[-min(window_size, len(self.trajectory_history)):]
        p_start = subset[0]
        p_end = subset[-1]

        displacement = math.sqrt((p_end.x - p_start.x) ** 2 + (p_end.y - p_start.y) ** 2)
        return displacement
