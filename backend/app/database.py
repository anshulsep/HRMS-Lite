from motor.motor_asyncio import AsyncIOMotorClient

from app.config import settings

client: AsyncIOMotorClient = None
db = None


async def connect_db():
    global client, db
    client = AsyncIOMotorClient(
        settings.mongodb_url,
        serverSelectionTimeoutMS=10000,
        tls=True,
        tlsAllowInvalidCertificates=False,
    )
    db = client[settings.database_name]
    # Verify connection works
    await client.admin.command("ping")
    print(f"Connected to MongoDB: {settings.database_name}")
    await db.employees.create_index("employee_id", unique=True)
    await db.employees.create_index("email", unique=True)
    await db.attendance.create_index([("employee_id", 1), ("date", 1)], unique=True)


async def close_db():
    global client
    if client:
        client.close()


def get_db():
    return db
