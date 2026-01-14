from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
import os
import shutil
from db import get_db
from db.schema.add_enterprise import SocialEnterpriseProject, ProjectStatus, GradeLevel

router = APIRouter(prefix="/enterprise", tags=["social_enterprise"])

UPLOAD_DIR = "/app/uploads/enterprise"
os.makedirs(UPLOAD_DIR, exist_ok=True)

class ProjectCreate(BaseModel):
    project_title: str = Field(..., min_length=1, max_length=255)
    category: str = Field(..., min_length=1, max_length=100)
    county: str = Field(..., min_length=1, max_length=100)
    grade_level: GradeLevel
    idea_description: str = Field(..., min_length=10)

class ProjectUpdate(BaseModel):
    project_title: Optional[str] = Field(None, min_length=1, max_length=255)
    category: Optional[str] = Field(None, min_length=1, max_length=100)
    county: Optional[str] = Field(None, min_length=1, max_length=100)
    grade_level: Optional[GradeLevel] = None
    idea_description: Optional[str] = Field(None, min_length=10)

class ProjectResponse(BaseModel):
    id: int
    project_title: str
    category: str
    county: str
    grade_level: str
    idea_description: str
    document_path: Optional[str]
    status: str
    created_at: datetime
    updated_at: datetime

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_project(
    project_title: str = Form(...),
    category: str = Form(...),
    county: str = Form(...),
    grade_level: str = Form(...),
    idea_description: str = Form(...),
    student_id: int = Form(...),
    document: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    # Check if student already has a project
    result = await db.execute(select(SocialEnterpriseProject).where(SocialEnterpriseProject.student_id == student_id))
    existing_project = result.scalar_one_or_none()
    if existing_project:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Student already has a project. Only one project per student is allowed."
        )
    
    # Check if title is unique for this student
    result = await db.execute(
        select(SocialEnterpriseProject).where(
            SocialEnterpriseProject.student_id == student_id,
            SocialEnterpriseProject.project_title == project_title
        )
    )
    if result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already have a project with this title"
        )
    
    document_path = None
    if document:
        file_extension = os.path.splitext(document.filename)[1]
        filename = f"{student_id}_{datetime.utcnow().timestamp()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(document.file, buffer)
        document_path = file_path
    
    new_project = SocialEnterpriseProject(
        student_id=student_id,
        project_title=project_title,
        category=category,
        county=county,
        grade_level=GradeLevel(grade_level),
        idea_description=idea_description,
        document_path=document_path
    )
    
    db.add(new_project)
    await db.commit()
    await db.refresh(new_project)
    
    return {
        "id": new_project.id,
        "project_title": new_project.project_title,
        "status": new_project.status.value,
        "message": "Project created successfully"
    }

@router.get("/student/{student_id}", response_model=List[ProjectResponse])
async def get_student_projects(student_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(SocialEnterpriseProject).where(SocialEnterpriseProject.student_id == student_id)
    )
    projects = result.scalars().all()
    
    return [
        {
            "id": p.id,
            "project_title": p.project_title,
            "category": p.category,
            "county": p.county,
            "grade_level": p.grade_level.value,
            "idea_description": p.idea_description,
            "document_path": p.document_path,
            "status": p.status.value,
            "created_at": p.created_at,
            "updated_at": p.updated_at
        }
        for p in projects
    ]

@router.get("/{project_id}")
async def get_project(project_id: int, student_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(SocialEnterpriseProject).where(
            SocialEnterpriseProject.id == project_id,
            SocialEnterpriseProject.student_id == student_id
        )
    )
    project = result.scalar_one_or_none()
    
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found or you don't have permission to view it"
        )
    
    return {
        "id": project.id,
        "project_title": project.project_title,
        "category": project.category,
        "county": project.county,
        "grade_level": project.grade_level.value,
        "idea_description": project.idea_description,
        "document_path": project.document_path,
        "status": project.status.value,
        "created_at": project.created_at,
        "updated_at": project.updated_at
    }

@router.put("/{project_id}")
async def update_project(
    project_id: int,
    student_id: int = Form(...),
    project_title: Optional[str] = Form(None),
    category: Optional[str] = Form(None),
    county: Optional[str] = Form(None),
    grade_level: Optional[str] = Form(None),
    idea_description: Optional[str] = Form(None),
    document: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(SocialEnterpriseProject).where(
            SocialEnterpriseProject.id == project_id,
            SocialEnterpriseProject.student_id == student_id
        )
    )
    project = result.scalar_one_or_none()
    
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found or you don't have permission to edit it"
        )
    
    if project.status != ProjectStatus.DRAFT:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only draft projects can be updated"
        )
    
    if project_title:
        # Check title uniqueness for this student
        result = await db.execute(
            select(SocialEnterpriseProject).where(
                SocialEnterpriseProject.student_id == student_id,
                SocialEnterpriseProject.project_title == project_title,
                SocialEnterpriseProject.id != project_id
            )
        )
        if result.scalar_one_or_none():
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="You already have another project with this title"
            )
        project.project_title = project_title
    
    if category:
        project.category = category
    if county:
        project.county = county
    if grade_level:
        project.grade_level = GradeLevel(grade_level)
    if idea_description:
        project.idea_description = idea_description
    
    if document:
        if project.document_path and os.path.exists(project.document_path):
            os.remove(project.document_path)
        
        file_extension = os.path.splitext(document.filename)[1]
        filename = f"{student_id}_{datetime.utcnow().timestamp()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(document.file, buffer)
        project.document_path = file_path
    
    await db.commit()
    await db.refresh(project)
    
    return {"message": "Project updated successfully", "id": project.id}

@router.delete("/{project_id}")
async def delete_project(project_id: int, student_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(SocialEnterpriseProject).where(
            SocialEnterpriseProject.id == project_id,
            SocialEnterpriseProject.student_id == student_id
        )
    )
    project = result.scalar_one_or_none()
    
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found or you don't have permission to delete it"
        )
    
    if project.status != ProjectStatus.DRAFT:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only draft projects can be deleted"
        )
    
    if project.document_path and os.path.exists(project.document_path):
        os.remove(project.document_path)
    
    await db.delete(project)
    await db.commit()
    
    return {"message": "Project deleted successfully"}

@router.post("/{project_id}/submit")
async def submit_project(project_id: int, student_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(SocialEnterpriseProject).where(
            SocialEnterpriseProject.id == project_id,
            SocialEnterpriseProject.student_id == student_id
        )
    )
    project = result.scalar_one_or_none()
    
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found or you don't have permission to submit it"
        )
    
    if project.status != ProjectStatus.DRAFT:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Project has already been submitted"
        )
    
    if not project.document_path:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot submit project without a document attachment"
        )
    
    project.status = ProjectStatus.SUBMITTED
    project.submitted_at = datetime.utcnow()
    
    await db.commit()
    await db.refresh(project)
    
    return {"message": "Project submitted successfully", "status": project.status.value}
