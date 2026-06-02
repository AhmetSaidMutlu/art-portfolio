import asyncpg
from contextlib import asynccontextmanager
from config import DATABASE_URL

pool: asyncpg.Pool | None = None

async def init_db():
    global pool
    pool = await asyncpg.create_pool(DATABASE_URL)

async def close_db():
    global pool
    if pool:
        await pool.close()

@asynccontextmanager
async def get_connection():
    global pool
    if not pool:
        raise RuntimeError("Database pool not initialized")
    async with pool.acquire() as conn:
        yield conn

async def fetch_one(query: str, *args):
    async with get_connection() as conn:
        return await conn.fetchrow(query, *args)

async def fetch_all(query: str, *args):
    async with get_connection() as conn:
        return await conn.fetch(query, *args)

async def execute(query: str, *args):
    async with get_connection() as conn:
        return await conn.execute(query, *args)

async def execute_returning(query: str, *args):
    async with get_connection() as conn:
        return await conn.fetchrow(query, *args)
