import os
import shutil
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.config import settings

router = APIRouter()

@router.post("")
async def upload_media(file: UploadFile = File(...)):
    allowed_extensions = [".jpg", ".jpeg", ".png", ".mp4", ".avi", ".mov", ".mkv"]
    file_ext = os.path.splitext(file.filename)[1].lower()
    
    if file_ext not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file extension '{file_ext}'. Allowed types: {', '.join(allowed_extensions)}"
        )

    file_location = os.path.join(settings.UPLOAD_DIR, file.filename)
    
    try:
        with open(file_location, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")

    return {
        "message": "File received successfully",
        "filename": file.filename,
        "content_type": file.content_type,
        "file_path": file_location
    }
