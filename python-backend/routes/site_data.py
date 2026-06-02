from fastapi import APIRouter
from database import fetch_one, fetch_all

router = APIRouter()

@router.get("/api/site-data")
async def get_site_data():
    """Get all site data for public consumption"""
    
    # Fetch profile
    profile_row = await fetch_one("SELECT * FROM profile LIMIT 1")
    profile = {
        "id": profile_row["id"],
        "name": profile_row["name"],
        "title": profile_row["title"],
        "imageUrl": profile_row["image_url"]
    } if profile_row else None
    
    # Fetch contact
    contact_row = await fetch_one("SELECT * FROM contact LIMIT 1")
    contact = {
        "id": contact_row["id"],
        "email": contact_row["email"],
        "location": contact_row["location"],
        "instagramUrl": contact_row["instagram_url"],
        "linkedinUrl": contact_row["linkedin_url"],
        "behanceUrl": contact_row["behance_url"],
        "dribbbleUrl": contact_row["dribbble_url"]
    } if contact_row else None
    
    # Fetch about
    about_row = await fetch_one("SELECT * FROM about LIMIT 1")
    about = {
        "id": about_row["id"],
        "bio": about_row["bio"],
        "yearsExperience": about_row["years_experience"],
        "projectsCompleted": about_row["projects_completed"],
        "awardsWon": about_row["awards_won"]
    } if about_row else None
    
    # Fetch projects
    project_rows = await fetch_all(
        "SELECT * FROM projects WHERE is_active = true ORDER BY sort_order ASC, id DESC"
    )
    projects = [
        {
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
        for row in project_rows
    ]
    
    return {
        "profile": profile,
        "contact": contact,
        "about": about,
        "projects": projects
    }
