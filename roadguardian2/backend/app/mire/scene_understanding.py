from app.fusion.fusion_models import FusionResult
from app.mire.incident_models import SceneSummary

class SceneUnderstandingModule:
    """
    Multimodal Scene Understanding Architecture.
    Analyzes FusionResult telemetry for road blockage, traffic congestion, multiple stopped vehicles,
    pedestrians on highway, and lane obstructions.
    """
    @staticmethod
    def analyze_scene(fusion_result: FusionResult) -> SceneSummary:
        tr = fusion_result.tracking_result
        stopped_cnt = tr.stationary_count
        pedestrians = tr.statistics.persons > 0

        congestion = "NORMAL"
        if tr.tracked_vehicles_count > 6:
            congestion = "MODERATE"

        blockage = stopped_cnt >= 3

        return SceneSummary(
            congestion_level=congestion,
            blockage_detected=blockage,
            pedestrian_on_road=pedestrians,
            stopped_vehicles_count=stopped_cnt,
            abnormal_behavior_detected=blockage or pedestrians
        )
