from motor.motor_asyncio import AsyncIOMotorClient 
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "portfolio")
COLLECTION_NAME = os.getenv("COLLECTION_NAME", "messages")

client = None
db = None
messages = None

async def connect():
    global client, db, messages
    client = AsyncIOMotorClient(MONGO_URI)
    db = client[DB_NAME]
    messages = db[COLLECTION_NAME]
    print(f"Connected to MongoDB: {MONGO_URI}, database: {DB_NAME}, collection: {COLLECTION_NAME}")

async def disconnect():
    global client
    if client:
        client.close()
        print("Disconnected from MongoDB")