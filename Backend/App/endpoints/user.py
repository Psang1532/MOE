from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from pydantic import BaseModel, Field
from typing import Optional
from db import get_db
from db.schema.add_user import User, UserType

router = APIRouter(prefix="/users", tags=["users"])

class StudentCreate(BaseModel):
    student_id: str = Field(..., min_length=1, max_length=50)
    name: str = Field(..., min_length=1, max_length=100)
    institution: str = Field(..., min_length=1, max_length=255)

class TeacherCreate(BaseModel):
    tsc_number: str = Field(..., min_length=1, max_length=50)
    national_id: str = Field(..., min_length=1, max_length=50)
    name: str = Field(..., min_length=1, max_length=100)

@router.post("/student", status_code=status.HTTP_201_CREATED)
async def create_student(student: StudentCreate, db: AsyncSession = Depends(get_db)):
    try:
        new_user = User(
            user_type=UserType.STUDENT,
            name=student.name,
            student_id=student.student_id,
            institution=student.institution
        )
        db.add(new_user)
        await db.commit()
        await db.refresh(new_user)
        return {"id": new_user.id, "user_type": new_user.user_type.value, "name": new_user.name}
    except IntegrityError:
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Student with ID {student.student_id} already exists"
        )

@router.post("/teacher", status_code=status.HTTP_201_CREATED)
async def create_teacher(teacher: TeacherCreate, db: AsyncSession = Depends(get_db)):
    try:
        new_user = User(
            user_type=UserType.TEACHER,
            name=teacher.name,
            tsc_number=teacher.tsc_number,
            national_id=teacher.national_id
        )
        db.add(new_user)
        await db.commit()
        await db.refresh(new_user)
        return {"id": new_user.id, "user_type": new_user.user_type.value, "name": new_user.name}
    except IntegrityError:
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Teacher with this TSC number or National ID already exists"
        )
