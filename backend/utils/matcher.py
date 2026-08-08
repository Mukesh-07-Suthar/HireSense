from utils.skill_extractor import extract_skills


def calculate_match(resume_text, job_description):

    resume_skills = extract_skills(resume_text)

    job_skills = extract_skills(job_description)

    matched_skills = set(resume_skills).intersection(set(job_skills))

    if len(job_skills) == 0:
        return 0

    match_percentage = (
        len(matched_skills) / len(job_skills)
    ) * 100

    return round(match_percentage, 2)