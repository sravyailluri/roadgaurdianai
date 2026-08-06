from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database.session import Base

class Incident(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)
    camera_id = Column(Integer, ForeignKey("cameras.id"), nullable=False)
    severity = Column(String, nullable=False, default="MEDIUM")  # CRITICAL, HIGH, MEDIUM, LOW
    confidence = Column(Float, nullable=False, default=0.85)
    status = Column(String, nullable=False, default="UNVERIFIED")  # UNVERIFIED, CONFIRMED, DISMISSED, RESOLVED
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    description = Column(String, nullable=True)

    camera = relationship("Camera", back_populates="incidents")
