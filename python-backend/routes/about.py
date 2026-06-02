from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional
from database import fetch_one, execute_returning
from middleware.clerk_auth import verify_clerk_token

router = APIRouter()

class AboutUpdate(BaseModel):
    bio: Optional[str] = None
    yearsExperience: Optional[str] = None
    projectsCompleted: Optional[str] = None
    awardsWon: Optional[str] = None

def row_to_about(row):
    return {
        "id": row["id"],
        "bio": row["bio"],
        "yearsExperience": row["years_experience"],
        "projectsCompleted": row["projects_completed"],
        "awardsWon": row["awards_won"]
    }

@router.get("/api/about")
async def get_about():
    """Get about data"""
    row = await fetch_one("SELECT * FROM about LIMIT 1")
    if not row:
        return None
    return row_to_about(row)

@router.put("/api/about")
async def update_about(data: AboutUpdate, _: dict = Depends(verify_clerk_token)):
    """Update about info (admin only)"""
    existing = await fetch_one("SELECT * FROM about LIMIT 1")
    
    field_mapping = {
        "bio": "bio",
        "yearsExperience": "years_experience",
        "projectsCompleted": "projects_completed",
        "awardsWon": "awards_won"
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
            query = f"UPDATE about SET {', '.join(updates)}, updated_at = NOW() WHERE id = ${idx} RETURNING *"
            row = await execute_returning(query, *values)
            return row_to_about(row)
        return row_to_about(existing)
    else:
        row = await execute_returning(
            "INSERT INTO about (bio, years_experience, projects_completed, awards_won) VALUES ($1, $2, $3, $4) RETURNING *",
            data.bio or "", data.yearsExperience or "", data.projectsCompleted or "", data.awardsWon or ""
        )
        return row_to_about(row)
