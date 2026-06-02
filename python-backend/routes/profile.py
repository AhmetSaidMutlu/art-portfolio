from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional
from database import fetch_one, execute_returning
from middleware.clerk_auth import verify_clerk_token

router = APIRouter()

class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    title: Optional[str] = None
    imageUrl: Optional[str] = None

def row_to_profile(row):
    return {
        "id": row["id"],
        "name": row["name"],
        "title": row["title"],
        "imageUrl": row["image_url"]
    }

@router.get("/api/profile")
async def get_profile():
    """Get profile data"""
    row = await fetch_one("SELECT * FROM profile LIMIT 1")
    if not row:
        return None
    return row_to_profile(row)

@router.put("/api/profile")
async def update_profile(data: ProfileUpdate, _: dict = Depends(verify_clerk_token)):
    """Update profile (admin only)"""
    existing = await fetch_one("SELECT * FROM profile LIMIT 1")
    
    if existing:
        # Update existing
        updates = []
        values = []
        idx = 1
        
        if data.name is not None:
            updates.append(f"name = ${idx}")
            values.append(data.name)
            idx += 1
        if data.title is not None:
            updates.append(f"title = ${idx}")
            values.append(data.title)
            idx += 1
        if data.imageUrl is not None:
            updates.append(f"image_url = ${idx}")
            values.append(data.imageUrl)
            idx += 1
        
        if updates:
            values.append(existing["id"])
            query = f"UPDATE profile SET {', '.join(updates)}, updated_at = NOW() WHERE id = ${idx} RETURNING *"
            row = await execute_returning(query, *values)
            return row_to_profile(row)
        return row_to_profile(existing)
    else:
        # Create new
        row = await execute_returning(
            "INSERT INTO profile (name, title, image_url) VALUES ($1, $2, $3) RETURNING *",
            data.name or "", data.title or "", data.imageUrl or ""
        )
        return row_to_profile(row)
