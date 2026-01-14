from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from db.schema.add_user import Base

class ProjectStatus(enum.Enum):
    DRAFT = "draft"
    SUBMITTED = "submitted"
    UNDER_REVIEW = "under_review"
    APPROVED = "approved"
    REJECTED = "rejected"

class GradeLevel(enum.Enum):
    GRADE_10 = "Grade 10"
    GRADE_11 = "Grade 11"
    GRADE_12 = "Grade 12"

class SocialEnterpriseProject(Base):
    __tablename__ = "social_enterprise_projects"
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    project_title = Column(String(255), nullable=False)
    category = Column(String(100), nullable=False)
    county = Column(String(100), nullable=False)
    grade_level = Column(Enum(GradeLevel), nullable=False)
    idea_description = Column(Text, nullable=False)
    document_path = Column(String(500), nullable=True)
    status = Column(Enum(ProjectStatus), default=ProjectStatus.DRAFT, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    submitted_at = Column(DateTime, nullable=True)
    
    student = relationship("User", backref="social_enterprise_projects")
