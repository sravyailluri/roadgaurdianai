from fastapi import APIRouter
from app.api.endpoints import dashboard, incidents, cameras, vehicles, upload, analyze, live, dispatch, scene, health, reports, highways, audit, auth

api_router = APIRouter()

# Base routes
api_router.include_router(auth.router, prefix="/auth", tags=["Authentication & Operators"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])
api_router.include_router(incidents.router, prefix="/incidents", tags=["Incidents"])
api_router.include_router(incidents.router, prefix="/incident", tags=["Incident Intelligence Engine"])
api_router.include_router(cameras.router, prefix="/cameras", tags=["Cameras"])
api_router.include_router(vehicles.router, prefix="/vehicles", tags=["Vehicles"])
api_router.include_router(upload.router, prefix="/upload", tags=["Media Upload"])
api_router.include_router(analyze.router, prefix="/analyze", tags=["Vision Analysis"])
api_router.include_router(live.router, prefix="/live", tags=["Live Vision Streams"])
api_router.include_router(dispatch.router, prefix="/dispatch", tags=["Emergency Dispatch"])
api_router.include_router(scene.router, prefix="/scene", tags=["Scene Understanding"])
api_router.include_router(health.router, prefix="/system", tags=["System Health"])
api_router.include_router(reports.router, prefix="/reports", tags=["Incident Reports"])
api_router.include_router(highways.router, prefix="/highways", tags=["Multi-Highway Management"])
api_router.include_router(audit.router, prefix="/audit", tags=["System Audit Trail"])

# Versioned /v1/ alias routes for complete compatibility
api_router.include_router(auth.router, prefix="/v1/auth", tags=["Auth V1"])
api_router.include_router(dashboard.router, prefix="/v1/dashboard", tags=["Dashboard V1"])
api_router.include_router(incidents.router, prefix="/v1/incidents", tags=["Incidents V1"])
api_router.include_router(incidents.router, prefix="/v1/incident", tags=["Incident V1"])
api_router.include_router(cameras.router, prefix="/v1/cameras", tags=["Cameras V1"])
api_router.include_router(vehicles.router, prefix="/v1/vehicles", tags=["Vehicles V1"])
api_router.include_router(upload.router, prefix="/v1/upload", tags=["Media Upload V1"])
api_router.include_router(analyze.router, prefix="/v1/analyze", tags=["Vision Analysis V1"])
api_router.include_router(live.router, prefix="/v1/live", tags=["Live Vision Streams V1"])
api_router.include_router(dispatch.router, prefix="/v1/dispatch", tags=["Emergency Dispatch V1"])
api_router.include_router(scene.router, prefix="/v1/scene", tags=["Scene Understanding V1"])
api_router.include_router(health.router, prefix="/v1/system", tags=["System Health V1"])
api_router.include_router(reports.router, prefix="/v1/reports", tags=["Incident Reports V1"])
api_router.include_router(highways.router, prefix="/v1/highways", tags=["Multi-Highway V1"])
api_router.include_router(audit.router, prefix="/v1/audit", tags=["System Audit Trail V1"])
