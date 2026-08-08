skills_list = [
    "python",
    "java",
    "c++",
    "react",
    "fastapi",
    "docker",
    "sql",
    "mongodb",
    "machine learning",
    "deep learning",
    "aws",
    "git",
    "javascript"
]


def extract_skills(text):

    text = text.lower()

    found_skills = []

    for skill in skills_list:

        if skill.lower() in text:
            found_skills.append(skill)

    return found_skills