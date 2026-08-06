from typing import Tuple, Dict, List
from app.core.tracking.config import HIGHWAY_LANES

class LaneManager:
    """
    Virtual Highway Lane Manager.
    Maps object coordinates to highway lanes, detects lane change transitions, and calculates occupancy.
    """

    @staticmethod
    def determine_lane(x: int, y2: int, frame_width: int) -> str:
        """
        Determines the highway lane based on normalized X coordinate.
        """
        if frame_width <= 0:
            return "Lane 2 (Center)"

        norm_x = x / float(frame_width)
        norm_x = max(0.0, min(1.0, norm_x))

        for lane_name, (start_ratio, end_ratio) in HIGHWAY_LANES.items():
            if start_ratio <= norm_x <= end_ratio:
                return lane_name

        return "Lane 2 (Center)"

    @staticmethod
    def calculate_lane_occupancy(active_tracks: List[Any]) -> Dict[str, int]:
        """
        Calculates total vehicles per lane.
        """
        occupancy = {lane: 0 for lane in HIGHWAY_LANES.keys()}
        for track in active_tracks:
            lane = getattr(track, 'lane', 'Lane 2 (Center)')
            if lane in occupancy:
                occupancy[lane] += 1
            else:
                occupancy[lane] = 1
        return occupancy
