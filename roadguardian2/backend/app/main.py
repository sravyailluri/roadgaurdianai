import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.config import settings
from app.api.router import api_router
from app.database.init_db import init_db

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="RoadGuardian AI - Highway Incident Intelligence System Backend API",
    version="2.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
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

# Include API Router
app.include_router(api_router, prefix=settings.API_V1_STR)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
