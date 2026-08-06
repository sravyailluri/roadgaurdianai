from datetime import datetime, timedelta
from app.database.session import engine, SessionLocal, Base
from app.models.camera import Camera
from app.models.incident import Incident
from app.models.vehicle import Vehicle

def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Check if seed data exists
    if db.query(Camera).first():
        # Clear old seed data with US highway names to replace with NHAI Indian highways
        db.query(Incident).delete()
        db.query(Vehicle).delete()
        db.query(Camera).delete()
        db.commit()

    # Seed Cameras with NHAI Indian Highways
    cameras = [
        Camera(camera_name="CAM-01 [NH-44 KM 210.0]", location="NH-44 KM 210", latitude=12.9716, longitude=77.5946, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam1"),
        Camera(camera_name="CAM-02 [NH-44 KM 214.0]", location="NH-44 KM 214", latitude=12.9750, longitude=77.5980, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam2"),
        Camera(camera_name="CAM-03 [NH-48 KM 45.0]", location="NH-48 KM 45", latitude=12.9800, longitude=77.6000, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam3"),
        Camera(camera_name="CAM-04 [NH-16 KM 180.0]", location="NH-16 KM 180", latitude=12.9850, longitude=77.6050, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam4"),
        Camera(camera_name="CAM-05 [NH-66 KM 92.0]", location="NH-66 KM 92", latitude=12.9900, longitude=77.6100, status="OFFLINE", stream_url="rtsp://live.roadguardian.io/stream/cam5"),
        Camera(camera_name="CAM-06 [NH-44 Toll Plaza #04]", location="NH-44 Toll Plaza", latitude=12.9950, longitude=77.6150, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam6"),
    ]
    db.add_all(cameras)
    db.commit()

    # Refresh cameras to get IDs
    c1 = db.query(Camera).filter_by(location="NH-44 KM 210").first()
    c2 = db.query(Camera).filter_by(location="NH-44 KM 214").first()
    c3 = db.query(Camera).filter_by(location="NH-48 KM 45").first()
    c4 = db.query(Camera).filter_by(location="NH-16 KM 180").first()

    now = datetime.utcnow()

    # Seed Incidents
    incidents = [
        Incident(camera_id=c1.id, severity="CRITICAL", confidence=0.96, status="CONFIRMED", timestamp=now - timedelta(minutes=4), description="Multi-vehicle collision on lane 2, severe traffic tailback"),
        Incident(camera_id=c2.id, severity="HIGH", confidence=0.89, status="UNVERIFIED", timestamp=now - timedelta(minutes=12), description="Stalled vehicle blocking right shoulder, potential hazard"),
        Incident(camera_id=c3.id, severity="MEDIUM", confidence=0.78, status="CONFIRMED", timestamp=now - timedelta(minutes=28), description="Debris on main carriageway lane 1"),
        Incident(camera_id=c4.id, severity="LOW", confidence=0.91, status="RESOLVED", timestamp=now - timedelta(hours=1, minutes=15), description="Slow moving heavy transport vehicle"),
        Incident(camera_id=c1.id, severity="HIGH", confidence=0.84, status="DISMISSED", timestamp=now - timedelta(hours=2, minutes=10), description="False trigger: shadow obstruction"),
    ]
    db.add_all(incidents)

    # Seed Vehicles
    vehicles = [
        Vehicle(track_id="TRK-9821", camera="CAM-01", status="NORMAL", entry_time=now - timedelta(minutes=2)),
        Vehicle(track_id="TRK-9822", camera="CAM-01", status="STATIONARY", entry_time=now - timedelta(minutes=6)),
        Vehicle(track_id="TRK-9823", camera="CAM-02", status="SPEEDING", entry_time=now - timedelta(minutes=1)),
        Vehicle(track_id="TRK-9824", camera="CAM-03", status="SUSPICIOUS", entry_time=now - timedelta(minutes=15)),
        Vehicle(track_id="TRK-9825", camera="CAM-04", status="NORMAL", entry_time=now - timedelta(minutes=30), exit_time=now - timedelta(minutes=25)),
    ]
    db.add_all(vehicles)

    db.commit()
    db.close()

if __name__ == '__main__':
    init_db()
