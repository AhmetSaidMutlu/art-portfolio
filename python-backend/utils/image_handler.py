import os
import uuid
from pathlib import Path
from fastapi import UploadFile, HTTPException
from config import UPLOAD_DIR

ALLOWED_EXTENSIONS = {'.jpg', '.jpeg', '.png', '.webp', '.gif'}
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB

def ensure_upload_dir():
    """Ensure upload directory exists"""
    Path(UPLOAD_DIR).mkdir(parents=True, exist_ok=True)

async def save_upload_file(file: UploadFile) -> str:
    """Save uploaded file and return the URL path"""
    ensure_upload_dir()
    
    # Validate extension
    ext = Path(file.filename or "").suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400, 
            detail=f"File type not allowed. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"
        )
    
    # Read file content
    content = await file.read()
    
    # Validate size
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File too large. Max 5MB allowed")
    
    # Generate unique filename
    unique_name = f"{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(UPLOAD_DIR, unique_name)
    
    # Save file
    with open(file_path, "wb") as f:
        f.write(content)
    
    # Return URL path (relative to public folder)
    return f"/uploads/{unique_name}"

def delete_file(url: str) -> bool:
    """Delete a file from uploads directory"""
    if not url or not url.startswith("/uploads/"):
        return False
    
    filename = url.replace("/uploads/", "")
    file_path = os.path.join(UPLOAD_DIR, filename)
    
    if os.path.exists(file_path):
        os.remove(file_path)
        return True
    return False
