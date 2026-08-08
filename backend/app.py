from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.resume_routes import router as resume_router
from database.database import engine
from models.user_model import User
from database.database import Base
from routes.auth_routes import router as auth_router
from models.analysis_model import Analysis
from routes.history_routes import router as history_router
from routes.chat_routes import router as chat_router

app = FastAPI()


Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Backend Running Successfully"}

app.include_router(resume_router)
app.include_router(auth_router)
app.include_router(history_router)
app.include_router(chat_router)