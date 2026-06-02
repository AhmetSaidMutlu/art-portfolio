from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional
from database import fetch_one, execute_returning
from middleware.clerk_auth import verify_clerk_token

router = APIRouter()

class ContactUpdate(BaseModel):
    email: Optional[str] = None
    location: Optional[str] = None
    instagramUrl: Optional[str] = None
    linkedinUrl: Optional[str] = None
    behanceUrl: Optional[str] = None
    dribbbleUrl: Optional[str] = None

def row_to_contact(row):
    return {
        "id": row["id"],
        "email": row["email"],
        "location": row["location"],
        "instagramUrl": row["instagram_url"],
        "linkedinUrl": row["linkedin_url"],
        "behanceUrl": row["behance_url"],
        "dribbbleUrl": row["dribbble_url"]
    }

@router.get("/api/contact")
async def get_contact():
    """Get contact data"""
    row = await fetch_one("SELECT * FROM contact LIMIT 1")
    if not row:
        return None
    return row_to_contact(row)

@router.put("/api/contact")
async def update_contact(data: ContactUpdate, _: dict = Depends(verify_clerk_token)):
    """Update contact info (admin only)"""
    existing = await fetch_one("SELECT * FROM contact LIMIT 1")
    
    field_mapping = {
        "email": "email",
        "location": "location",
        "instagramUrl": "instagram_url",
        "linkedinUrl": "linkedin_url",
        "behanceUrl": "behance_url",
        "dribbbleUrl": "dribbble_url"
    }
    
    if existing:
        updates = []
        values = []
        idx = 1
        
        for field, column in field_mapping.items():
            value = getattr(data, field)
            if value is not None:
                updates.append(f"{column} = ${idx}")
                values.append(value)
                idx += 1
        
        if updates:
            values.append(existing["id"])
            query = f"UPDATE contact SET {', '.join(updates)}, updated_at = NOW() WHERE id = ${idx} RETURNING *"
            row = await execute_returning(query, *values)
            return row_to_contact(row)
        return row_to_contact(existing)
    else:
        row = await execute_returning(
            """INSERT INTO contact (email, location, instagram_url, linkedin_url, behance_url, dribbble_url) 
               VALUES ($1, $2, $3, $4, $5, $6) RETURNING *""",
            data.email or "", data.location or "", data.instagramUrl or "",
            data.linkedinUrl or "", data.behanceUrl or "", data.dribbbleUrl or ""
        )
        return row_to_contact(row)
