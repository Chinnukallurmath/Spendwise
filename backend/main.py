from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from models import Budget, Transaction, User
from routes_auth import router as auth_router
from routes_data import router as data_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="SpendWise API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(data_router)

@app.get("/")
def root():
    return {"status": "ok", "message": "SpendWise API is running", "docs": "/docs"}


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "SpendWise API"}

