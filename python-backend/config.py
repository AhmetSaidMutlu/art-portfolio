import os
from dotenv import load_dotenv

load_dotenv()

# Database
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/portfolio_db")

# Clerk
CLERK_PEM_PUBLIC_KEY = os.getenv("CLERK_PEM_PUBLIC_KEY", "")
CLERK_ISSUER = os.getenv("CLERK_ISSUER", "")

# File paths
NEXTJS_PUBLIC_PATH = os.getenv("NEXTJS_PUBLIC_PATH", "../public")
UPLOAD_DIR = os.path.join(NEXTJS_PUBLIC_PATH, "uploads")

# CORS
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
