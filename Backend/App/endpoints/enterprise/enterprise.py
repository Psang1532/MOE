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
from db.schema.add_user import User, UserType
from settings import settings
from app.services import enterprise_service
from app.services import common as service_common

router = APIRouter(prefix="/enterprise", tags=["social_enterprise"])

UPLOAD_DIR = os.path.join(settings.UPLOAD_BASE, "enterprise")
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

async def _resolve_student_internal_id(student_id_external: str, db: AsyncSession) -> int:
    result = await db.execute(select(User).where(User.student_id == student_id_external))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found"
        )
    if user.user_type != UserType.STUDENT:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User is not a student"
        )
    return user.id


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_project(
    project_title: str = Form(...),
    category: str = Form(...),
    county: str = Form(...),
    grade_level: str = Form(...),
    idea_description: str = Form(...),
    student_id: str = Form(...),
    document: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    print("Received enterprise request:")
    print(f"  student_id: {student_id}")
    print(f"  project_title: {project_title}")
    print(f"  grade_level: {grade_level}")
    print(f"  has_document: {document is not None}")
    if not document:
        print("No document provided")

    
    try:
        new_project = await enterprise_service.create_project(
            db=db,
            student_external_id=student_id,
            project_title=project_title,
            category=category,
            county=county,
            grade_level=grade_level,
            idea_description=idea_description,
            document=document,
        )
        return {
            "id": new_project.id,
            "project_title": new_project.project_title,
            "status": new_project.status.value,
            "message": "Project created successfully",
        }
    except service_common.NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    except service_common.ConflictError as e:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(e))
    except service_common.BadRequestError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    except service_common.ForbiddenError as e:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(e))
    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Internal server error")

@router.get("/student/{student_id}", response_model=List[ProjectResponse])
async def get_student_projects(student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(
        select(SocialEnterpriseProject).where(SocialEnterpriseProject.student_id == internal_student_id)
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
async def get_project(project_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(
        select(SocialEnterpriseProject).where(
            SocialEnterpriseProject.id == project_id,
            SocialEnterpriseProject.student_id == internal_student_id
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
    student_id: str = Form(...),
    project_title: Optional[str] = Form(None),
    category: Optional[str] = Form(None),
    county: Optional[str] = Form(None),
    grade_level: Optional[str] = Form(None),
    idea_description: Optional[str] = Form(None),
    document: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    try:
        project = await enterprise_service.update_project(
            db=db,
            project_id=project_id,
            student_external_id=student_id,
            project_title=project_title,
            category=category,
            county=county,
            grade_level=grade_level,
            idea_description=idea_description,
            document=document,
        )
        return {"message": "Project updated successfully", "id": project.id}
    except service_common.NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    except service_common.ConflictError as e:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(e))
    except service_common.BadRequestError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    except service_common.ForbiddenError as e:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(e))
    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Internal server error")

@router.delete("/{project_id}")
async def delete_project(project_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    try:
        await enterprise_service.delete_project(db=db, project_id=project_id, student_external_id=student_id)
        return {"message": "Project deleted successfully"}
    except service_common.NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    except service_common.BadRequestError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    except service_common.ForbiddenError as e:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(e))
    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Internal server error")

@router.post("/{project_id}/submit")
async def submit_project(project_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    try:
        project = await enterprise_service.submit_project(db=db, project_id=project_id, student_external_id=student_id)
        return {"message": "Project submitted successfully", "status": project.status.value}
    except service_common.NotFoundError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    except service_common.BadRequestError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    except service_common.ForbiddenError as e:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(e))
    except Exception:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Internal server error")
