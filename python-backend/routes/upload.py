from fastapi import APIRouter, Depends, UploadFile, File
from middleware.clerk_auth import verify_clerk_token
from utils.image_handler import save_upload_file

router = APIRouter()

@router.post("/api/upload")
async def upload_file(file: UploadFile = File(...), _: dict = Depends(verify_clerk_token)):
    """Upload an image file (admin only)"""
    url = await save_upload_file(file)
    return {"url": url}
