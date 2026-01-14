from sqlalchemy import Column, Integer, String, Enum
from sqlalchemy.orm import declarative_base
import enum

Base = declarative_base()

class UserType(enum.Enum):
    STUDENT = "student"
    TEACHER = "teacher"

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    user_type = Column(Enum(UserType), nullable=False)
    name = Column(String(100), nullable=False)
    
    # Student fields
    student_id = Column(String(50), unique=True, nullable=True)
    institution = Column(String(255), nullable=True)
    
    # Teacher fields
    tsc_number = Column(String(50), unique=True, nullable=True)
    national_id = Column(String(50), unique=True, nullable=True)
