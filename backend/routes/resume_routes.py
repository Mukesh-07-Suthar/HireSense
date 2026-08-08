from fastapi import APIRouter, UploadFile, File, Form
from utils.resume_parser import extract_text_from_pdf
from utils.skill_extractor import extract_skills
from utils.matcher import calculate_match
from utils.missing_skills import extract_missing_skills
import shutil
from sqlalchemy.orm import Session
from fastapi import Depends

from database.database import get_db
from models.analysis_model import Analysis

router = APIRouter()


@router.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...),
    db: Session = Depends(get_db)
):

    file_path = file.filename

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    extracted_text = extract_text_from_pdf(file_path)

    skills = extract_skills(extracted_text)
    jd_skills = extract_skills(job_description)
    skills_found = list(
    set(skills).intersection(set(jd_skills))
    )

    match_percentage = calculate_match(
        extracted_text,
        job_description
    )

    missing_skills = extract_missing_skills(
        extracted_text,
        job_description
    )

    new_analysis = Analysis(

    user_email="tanushree@gmail.com",

    match_percentage=match_percentage,

    skills_found=", ".join(skills_found),

    missing_skills=", ".join(missing_skills)
    )

    db.add(new_analysis)

    db.commit()
    

    

    return {
        "filename": file.filename,
        "skills_found": skills_found,
        "missing_skills": missing_skills,
        "match_percentage": match_percentage,
        "extracted_text": extracted_text
    }