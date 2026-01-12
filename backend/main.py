from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone
import os

import db 
from models import ContactIn, ContactOut

app = FastAPI(title="Portfolio API", version="1.0.0")

# Allowed origins (React frontend will call this)
origins = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "http://localhost:8000").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    print("Starting FastAPI server...")
    await db.connect()

@app.on_event("shutdown")
async def shutdown():
    print("Shutting down FastAPI server...")
    await db.disconnect()

@app.get("/contact")
async def contact():
    return {"ok": True}

@app.post("/api/contact", response_model=ContactOut, status_code=201)
async def create_contact(payload: ContactIn):
    doc = {
        "name": payload.name.strip(),
        "email": payload.email.lower(),
        "message": payload.message.strip(),
        "createdAt": datetime.now(timezone.utc),
    }

    try:
        result = await db.messages.insert_one(doc)
        print(f"New contact saved with id {result.inserted_id}")
        return {"id": str(result.inserted_id), "createdAt": doc["createdAt"]}
    except Exception as e:
        print(f"Database error: {e}")
        raise HTTPException(status_code=500, detail="Database error")