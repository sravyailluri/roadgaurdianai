from app.core.tracking.tracking_models import TrackState
from app.core.tracking.config import STATIONARY_FRAME_WINDOW, STATIONARY_DISTANCE_THRESHOLD

class ObjectStateMachine:
    """
    Manages state transitions for tracked objects.
    States: NEW -> MOVING / STATIONARY -> LOST -> EXITED.
    """
    @staticmethod
    def update_state(
        current_state: TrackState,
        frame_count: int,
        displacement: float,
        is_matched: bool,
        lost_frames: int,
        max_lost: int = 30
    ) -> TrackState:
        if not is_matched:
            if lost_frames >= max_lost:
                return TrackState.EXITED
            return TrackState.LOST

        if frame_count < 5:
            return TrackState.NEW

        if displacement <= STATIONARY_DISTANCE_THRESHOLD and frame_count >= STATIONARY_FRAME_WINDOW:
            return TrackState.STATIONARY

        return TrackState.MOVING
