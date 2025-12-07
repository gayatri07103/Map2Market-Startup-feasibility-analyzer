# backend/app/models.py

from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
from datetime import datetime


# Analysis Models
class AnalysisRequest(BaseModel):
    idea: str
    locations: List[str]


class AnalysisResponse(BaseModel):
    idea: str
    locations: List[str]
    output: dict


# User Authentication Models
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class User(BaseModel):
    id: str = Field(alias="_id")
    email: EmailStr
    full_name: Optional[str] = None
    created_at: datetime
    is_active: bool = True
    
    class Config:
        populate_by_name = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    email: Optional[str] = None
