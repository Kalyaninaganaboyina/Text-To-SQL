# backend/main.py

from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from backend.query_engine import process_query

app = FastAPI(
    title="Text-to-SQL API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

class UserQuery(BaseModel):
    question: str


@app.get("/")
def home():
    return {
        "message": "Welcome to Text-to-SQL API"
    }


@app.post("/ask")
def ask_question(query: UserQuery):

    result = process_query(query.question)

    if not result["success"]:
        raise HTTPException(
            status_code=400,
            detail=result["error"]
        )

    return result