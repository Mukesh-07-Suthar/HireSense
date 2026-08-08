from sqlalchemy import Column, Integer, String, ForeignKey
from database.database import Base


class Analysis(Base):

    __tablename__ = "analyses"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_email = Column(
        String,
        nullable=False
    )

    match_percentage = Column(
        Integer,
        nullable=False
    )

    skills_found = Column(
        String,
        nullable=False
    )

    missing_skills = Column(
        String,
        nullable=False
    )