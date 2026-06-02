import jwt
from fastapi import HTTPException, Security
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from config import CLERK_PEM_PUBLIC_KEY, CLERK_ISSUER

security = HTTPBearer()

async def verify_clerk_token(credentials: HTTPAuthorizationCredentials = Security(security)) -> dict:
    """Verify Clerk JWT token and return the payload"""
    token = credentials.credentials
    
    if not CLERK_PEM_PUBLIC_KEY:
        raise HTTPException(status_code=500, detail="Clerk public key not configured")
    
    try:
        payload = jwt.decode(
            token,
            CLERK_PEM_PUBLIC_KEY,
            algorithms=["RS256"],
            options={"verify_aud": False},
            issuer=CLERK_ISSUER if CLERK_ISSUER else None
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.InvalidTokenError as e:
        raise HTTPException(status_code=401, detail=f"Invalid token: {str(e)}")
