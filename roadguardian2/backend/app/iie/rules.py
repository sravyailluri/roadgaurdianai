from app.iie.config import MINIMUM_VERIFICATION_CONFIDENCE

class RuleEngine:
    """
    Rule Engine helper for IIE verification criteria.
    """
    @staticmethod
    def is_confidence_sufficient(confidence_score: float) -> bool:
        return confidence_score >= MINIMUM_VERIFICATION_CONFIDENCE
