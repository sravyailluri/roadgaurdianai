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
        db.close()
        return

    # Seed Cameras
    cameras = [
        Camera(camera_name="CAM-01 [I-95 North Mile 42]", location="I-95 N - Exit 14 Interchange", latitude=38.8951, longitude=-77.0364, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam1"),
        Camera(camera_name="CAM-02 [I-95 South Mile 45]", location="I-95 S - Toll Plaza", latitude=38.8910, longitude=-77.0420, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam2"),
        Camera(camera_name="CAM-03 [US-1 East Junction]", location="US-1 E - Bridge Approach", latitude=38.8980, longitude=-77.0310, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam3"),
        Camera(camera_name="CAM-04 [I-495 Beltway Inner]", location="I-495 Inner Loop - Overpass 9", latitude=38.9020, longitude=-77.0500, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam4"),
        Camera(camera_name="CAM-05 [I-495 Beltway Outer]", location="I-495 Outer Loop - Exit 33", latitude=38.8850, longitude=-77.0250, status="OFFLINE", stream_url="rtsp://live.roadguardian.io/stream/cam5"),
        Camera(camera_name="CAM-06 [State Hwy 267 Connector]", location="State Hwy 267 - Mile 12", latitude=38.9100, longitude=-77.0600, status="ACTIVE", stream_url="rtsp://live.roadguardian.io/stream/cam6"),
    ]
    db.add_all(cameras)
    db.commit()

    # Refresh cameras to get IDs
    c1 = db.query(Camera).filter_by(camera_name="CAM-01 [I-95 North Mile 42]").first()
    c2 = db.query(Camera).filter_by(camera_name="CAM-02 [I-95 South Mile 45]").first()
    c3 = db.query(Camera).filter_by(camera_name="CAM-03 [US-1 East Junction]").first()
    c4 = db.query(Camera).filter_by(camera_name="CAM-04 [I-495 Beltway Inner]").first()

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
