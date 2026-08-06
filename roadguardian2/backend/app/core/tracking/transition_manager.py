from datetime import datetime
from typing import List, Optional
from app.core.tracking.tracking_models import EntryExitEvent

class TransitionManager:
    """
    Emits ENTRY_EVENT and EXIT_EVENT events when objects enter or exit the highway camera field of view.
    """
    @staticmethod
    def create_entry_event(track_id: int, object_class: str, frame_number: int, lane: str) -> EntryExitEvent:
        timestamp_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        return EntryExitEvent(
            event_type="ENTRY_EVENT",
            track_id=track_id,
            object_class=object_class,
            timestamp=timestamp_str,
            frame_number=frame_number,
            lane=lane
        )

    @staticmethod
    def create_exit_event(track_id: int, object_class: str, frame_number: int, lane: str) -> EntryExitEvent:
        timestamp_str = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")
        return EntryExitEvent(
            event_type="EXIT_EVENT",
            track_id=track_id,
            object_class=object_class,
            timestamp=timestamp_str,
            frame_number=frame_number,
            lane=lane
        )
