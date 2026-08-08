from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import get_db
from models.analysis_model import Analysis

router = APIRouter()


@router.get("/history")
def get_history(
    db: Session = Depends(get_db)
):

    analyses = db.query(Analysis).all()

    return analyses