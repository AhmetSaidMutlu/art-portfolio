from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from database import fetch_one, fetch_all, execute, execute_returning
from middleware.clerk_auth import verify_clerk_token

router = APIRouter()

class ProjectCreate(BaseModel):
    title: str
    coverImage: Optional[str] = None
    year: Optional[str] = None
    location: Optional[str] = None
    category: Optional[str] = None
    area: Optional[str] = None
    description: Optional[str] = None
    details: Optional[str] = None
    gallery: Optional[List[str]] = []
    isActive: bool = True
    sortOrder: int = 0

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    coverImage: Optional[str] = None
    year: Optional[str] = None
    location: Optional[str] = None
    category: Optional[str] = None
    area: Optional[str] = None
    description: Optional[str] = None
    details: Optional[str] = None
    gallery: Optional[List[str]] = None
    isActive: Optional[bool] = None
    sortOrder: Optional[int] = None

def row_to_project(row):
    return {
        "id": row["id"],
        "title": row["title"],
        "coverImage": row["cover_image"],
        "year": row["year"],
        "location": row["location"],
        "category": row["category"],
        "area": row["area"],
        "description": row["description"],
        "details": row["details"],
        "gallery": row["gallery"] or [],
        "isActive": row["is_active"],
        "sortOrder": row["sort_order"]
    }

@router.get("/api/projects")
async def get_projects():
    """Get all projects (public)"""
    rows = await fetch_all(
        "SELECT * FROM projects WHERE is_active = true ORDER BY sort_order ASC, id DESC"
    )
    return [row_to_project(row) for row in rows]

@router.get("/api/projects/all")
async def get_all_projects(_: dict = Depends(verify_clerk_token)):
    """Get all projects including inactive (admin only)"""
    rows = await fetch_all(
        "SELECT * FROM projects ORDER BY sort_order ASC, id DESC"
    )
    return [row_to_project(row) for row in rows]

@router.get("/api/projects/{project_id}")
async def get_project(project_id: int):
    """Get single project by ID"""
    row = await fetch_one("SELECT * FROM projects WHERE id = $1", project_id)
    if not row:
        raise HTTPException(status_code=404, detail="Project not found")
    return row_to_project(row)

@router.post("/api/projects")
async def create_project(data: ProjectCreate, _: dict = Depends(verify_clerk_token)):
    """Create a new project (admin only)"""
    row = await execute_returning(
        """
        INSERT INTO projects (title, cover_image, year, location, category, area, 
                              description, details, gallery, is_active, sort_order)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING *
        """,
        data.title, data.coverImage, data.year, data.location, data.category,
        data.area, data.description, data.details, data.gallery, data.isActive, data.sortOrder
    )
    return row_to_project(row)

@router.put("/api/projects/{project_id}")
async def update_project(project_id: int, data: ProjectUpdate, _: dict = Depends(verify_clerk_token)):
    """Update a project (admin only)"""
    existing = await fetch_one("SELECT * FROM projects WHERE id = $1", project_id)
    if not existing:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # Build update query dynamically
    updates = []
    values = []
    idx = 1
    
    field_mapping = {
        "title": "title",
        "coverImage": "cover_image",
        "year": "year",
        "location": "location",
        "category": "category",
        "area": "area",
        "description": "description",
        "details": "details",
        "gallery": "gallery",
        "isActive": "is_active",
        "sortOrder": "sort_order"
    }
    
    for field, column in field_mapping.items():
        value = getattr(data, field)
        if value is not None:
            updates.append(f"{column} = ${idx}")
            values.append(value)
            idx += 1
    
    if not updates:
        return row_to_project(existing)
    
    values.append(project_id)
    query = f"UPDATE projects SET {', '.join(updates)}, updated_at = NOW() WHERE id = ${idx} RETURNING *"
    row = await execute_returning(query, *values)
    return row_to_project(row)

@router.delete("/api/projects/{project_id}")
async def delete_project(project_id: int, _: dict = Depends(verify_clerk_token)):
    """Delete a project (admin only)"""
    existing = await fetch_one("SELECT * FROM projects WHERE id = $1", project_id)
    if not existing:
        raise HTTPException(status_code=404, detail="Project not found")
    
    await execute("DELETE FROM projects WHERE id = $1", project_id)
    return {"message": "Project deleted successfully"}
