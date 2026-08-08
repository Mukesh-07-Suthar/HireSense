from utils.skill_extractor import skills_list


def extract_missing_skills(resume_text, job_description):

    resume_text = resume_text.lower()
    job_description = job_description.lower()

    resume_skills = []
    job_skills = []

    for skill in skills_list:

        if skill in resume_text:
            resume_skills.append(skill)

        if skill in job_description:
            job_skills.append(skill)

    missing_skills = list(
        set(job_skills) - set(resume_skills)
    )

    return missing_skills