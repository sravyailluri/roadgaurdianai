from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from app.database.session import Base

class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    track_id = Column(String, nullable=False, index=True)
    camera = Column(String, nullable=False)
    entry_time = Column(DateTime(timezone=True), server_default=func.now())
    exit_time = Column(DateTime(timezone=True), nullable=True)
    status = Column(String, nullable=False, default="NORMAL")  # NORMAL, SUSPICIOUS, STATIONARY, SPEEDING
