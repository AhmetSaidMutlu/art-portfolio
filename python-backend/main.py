from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import CORS_ORIGINS
from database import init_db, close_db
from routes import site_data, projects, profile, contact, about, upload

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_db()
    yield
    # Shutdown
    await close_db()

app = FastAPI(
    title="Portfolio Admin API",
    description="Backend API for portfolio admin panel",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(site_data.router)
app.include_router(projects.router)
app.include_router(profile.router)
app.include_router(contact.router)
app.include_router(about.router)
app.include_router(upload.router)

@app.get("/")
async def root():
    return {"message": "Portfolio Admin API", "status": "running"}

@app.get("/health")
async def health():
    return {"status": "healthy"}
