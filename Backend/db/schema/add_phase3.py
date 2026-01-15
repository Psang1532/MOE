from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from db.schema.add_user import Base


class ActionResearchPhase3(Base):
    __tablename__ = "action_research_phase3"

    id = Column(Integer, primary_key=True, index=True)
    phase2_id = Column(Integer, ForeignKey("action_research_phase2.id"), nullable=False, unique=True)

    final_reflection = Column(String(255), nullable=False)
    comparison_with_other_research = Column(String(255), nullable=True)
    situation_change = Column(String(255), nullable=True)
    how_would_do_differently = Column(String(255), nullable=True)
    impact_of_project = Column(String(255), nullable=True)

    # Store references as JSON array of strings; uploads as JSON array of saved file paths
    references = Column(JSON, nullable=True)
    uploads = Column(JSON, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    phase2 = relationship("Phase2Entry", backref="phase3")
