from pydantic import BaseModel, EmailStr
from datetime import datetime

class ContactIn(BaseModel):
    name: str
    email: EmailStr
    message: str

class ContactOut(BaseModel):
    id: str
    createdAt: datetime