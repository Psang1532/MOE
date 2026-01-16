from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, Date, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from db.schema.add_user import Base


class PhaseStatus(enum.Enum):
    DRAFT = "draft"
    SUBMITTED = "submitted"
    UNDER_REVIEW = "under_review"
    APPROVED = "approved"
    REJECTED = "rejected"


class ActionResearchPhase1(Base):
    __tablename__ = "action_research_phase1"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    project_title = Column(String(255), nullable=False)

    problem_context = Column(Text, nullable=False)
    problem_statement = Column(Text, nullable=False)

    main_question = Column(Text, nullable=False)
    specific_question_1 = Column(Text, nullable=True)
    specific_question_2 = Column(Text, nullable=True)
    specific_question_3 = Column(Text, nullable=True)

    literature_summary = Column(Text, nullable=True)
    resolution_other_context = Column(Text, nullable=True)
    planned_action = Column(Text, nullable=True)

    proposed_duration_days = Column(Integer, nullable=True)

    document_path = Column(String(500), nullable=True)
    status = Column(Enum(PhaseStatus), default=PhaseStatus.DRAFT, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    submitted_at = Column(DateTime, nullable=True)

    student = relationship("User", backref="action_research_phase1")


class Phase1Summary(Base):
    __tablename__ = "action_research_phase1_summaries"

    id = Column(Integer, primary_key=True, index=True)
    phase1_id = Column(Integer, ForeignKey("action_research_phase1.id"), nullable=False)
    entry_date = Column(Date, nullable=False)
    action_taken = Column(String(100), nullable=False)
    reflection = Column(String(100), nullable=False)
    next_step = Column(String(100), nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    phase1 = relationship("ActionResearchPhase1", backref="summaries")
