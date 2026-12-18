from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    email: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class TransactionCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=160)
    amount: float = Field(..., gt=0)
    type: Literal["income", "expense"]
    category: str = Field(default="General", min_length=1, max_length=80)
    date: str = Field(..., pattern=r"^\d{4}-\d{2}-\d{2}$")


class TransactionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    amount: float
    type: str
    category: str
    date: str


class BudgetCreate(BaseModel):
    category: str = Field(..., min_length=1, max_length=80)
    limit: float = Field(..., gt=0)
    month: Optional[str] = Field(default="2026-12", pattern=r"^\d{4}-\d{2}$")


class BudgetOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    category: str
    limit: float
    month: str