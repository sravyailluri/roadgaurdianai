from app.fusion.fusion_models import FusionResult

class ConfidenceEngine:
    """
    Bayesian and heuristic confidence score calculator for verified incidents.
    """
    @staticmethod
    def calculate_confidence(fusion_result: FusionResult) -> float:
        return fusion_result.fusion_score * 0.5
