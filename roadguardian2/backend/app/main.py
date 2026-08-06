import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.config import settings
from app.api.router import api_router
from app.api.endpoints import auth, dispatch
from app.database.init_db import init_db

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="RoadGuardian AI - Highway Incident Intelligence System Backend API",
    version="2.0.0"
)

# CORS middleware allowing all origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files directory for uploaded/processed videos
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/static/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Startup event to auto-initialize DB
@app.on_event("startup")
def on_startup():
    init_db()

# Health check endpoint
@app.get("/")
def root():
    return {
        "status": "running",
        "application": "RoadGuardian AI",
        "vision_engine": "YOLO Perception Layer Active"
    }

# Explicit Auth Routes at root, /api/auth, /api/v1/auth
app.include_router(auth.router, prefix="/auth", tags=["Auth Direct"])
app.include_router(auth.router, prefix="/v1/auth", tags=["Auth V1 Direct"])
app.include_router(auth.router, prefix="/api/auth", tags=["API Auth Direct"])
app.include_router(auth.router, prefix="/api/v1/auth", tags=["API V1 Auth Direct"])

# Explicit Dispatch Routes for Twilio SMS resilience
app.include_router(dispatch.router, prefix="/dispatch", tags=["Dispatch Direct"])
app.include_router(dispatch.router, prefix="/v1/dispatch", tags=["Dispatch V1 Direct"])
app.include_router(dispatch.router, prefix="/api/dispatch", tags=["API Dispatch Direct"])
app.include_router(dispatch.router, prefix="/api/v1/dispatch", tags=["API V1 Dispatch Direct"])

# Include main API Router
app.include_router(api_router, prefix=settings.API_V1_STR)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
