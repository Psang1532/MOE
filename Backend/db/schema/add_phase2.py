from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, Date, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from db.schema.add_user import Base


class Phase2Status(enum.Enum):
    DRAFT = "draft"
    SUBMITTED = "submitted"
    UNDER_REVIEW = "under_review"
    APPROVED = "approved"
    REJECTED = "rejected"


class Phase2Entry(Base):
    __tablename__ = "action_research_phase2"

    id = Column(Integer, primary_key=True, index=True)
    phase1_id = Column(Integer, ForeignKey("action_research_phase1.id"), nullable=False)
    question_index = Column(Integer, nullable=False)  # 1..3

    action_taken = Column(String(100), nullable=False)
    duration_days = Column(Integer, nullable=True)
    observed_outcomes = Column(String(255), nullable=True)
    evidence_path = Column(String(500), nullable=True)
    reflection = Column(String(255), nullable=True)

    status = Column(Enum(Phase2Status), default=Phase2Status.DRAFT, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    submitted_at = Column(DateTime, nullable=True)

    phase1 = relationship("ActionResearchPhase1", backref="phase2_entries")


class Phase2Summary(Base):
    __tablename__ = "action_research_phase2_summaries"

    id = Column(Integer, primary_key=True, index=True)
    phase2_id = Column(Integer, ForeignKey("action_research_phase2.id"), nullable=False)
    entry_date = Column(Date, nullable=False)
    action_taken = Column(String(100), nullable=False)
    reflection = Column(String(100), nullable=False)
    next_step = Column(String(100), nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    phase2 = relationship("Phase2Entry", backref="summaries")
