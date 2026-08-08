from fastapi import APIRouter
from pydantic import BaseModel
from google import genai
from dotenv import load_dotenv
import os

load_dotenv(dotenv_path=".env")


router = APIRouter()

# Gemini Client

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


class ChatRequest(BaseModel):

    message: str


@router.post("/chat")

async def chat(request: ChatRequest):

    response = client.models.generate_content(
        model="gemini-2.0-flash",
        contents=request.message
    )

    return {
        "response": response.text
    }