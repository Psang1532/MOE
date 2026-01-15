from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime, date
import os
import shutil
from db import get_db
from db.schema.add_phase1 import ActionResearchPhase1, PhaseStatus, Phase1Summary
from db.schema.add_user import User, UserType
from settings import settings

router = APIRouter(prefix="/phase1", tags=["action_research_phase1"])

UPLOAD_DIR = os.path.join(settings.UPLOAD_BASE, "phase1")
os.makedirs(UPLOAD_DIR, exist_ok=True)


class Phase1Create(BaseModel):
    project_title: str = Field(..., min_length=1, max_length=255)
    problem_context: str = Field(..., min_length=10)
    problem_statement: str = Field(..., min_length=10)
    main_question: str = Field(..., min_length=5)
    specific_question_1: Optional[str] = None
    specific_question_2: Optional[str] = None
    specific_question_3: Optional[str] = None
    literature_summary: Optional[str] = None
    resolution_other_context: Optional[str] = None
    planned_action: Optional[str] = None
    proposed_duration_days: Optional[int] = None


class Phase1Response(BaseModel):
    id: int
    project_title: str
    problem_context: str
    problem_statement: str
    main_question: str
    specific_question_1: Optional[str]
    specific_question_2: Optional[str]
    specific_question_3: Optional[str]
    literature_summary: Optional[str]
    resolution_other_context: Optional[str]
    planned_action: Optional[str]
    proposed_duration_days: Optional[int]
    document_path: Optional[str]
    status: str
    created_at: datetime
    updated_at: datetime


class SummaryCreateResponse(BaseModel):
    id: int
    message: str


class SummaryResponse(BaseModel):
    id: int
    entry_date: date
    action_taken: str
    reflection: str
    next_step: str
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
async def create_phase1(
    project_title: str = Form(...),
    problem_context: str = Form(...),
    problem_statement: str = Form(...),
    main_question: str = Form(...),
    specific_question_1: Optional[str] = Form(None),
    specific_question_2: Optional[str] = Form(None),
    specific_question_3: Optional[str] = Form(None),
    literature_summary: Optional[str] = Form(None),
    resolution_other_context: Optional[str] = Form(None),
    planned_action: Optional[str] = Form(None),
    proposed_duration_days: Optional[int] = Form(None),
    student_id: str = Form(...),
    document: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)

    # Only one Phase1 project per student
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.student_id == internal_student_id))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Student already has a Phase 1 project")

    document_path = None
    if document:
        file_extension = os.path.splitext(document.filename)[1]
        filename = f"{student_id}_{datetime.utcnow().timestamp()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(document.file, buffer)
        document_path = file_path

    new_item = ActionResearchPhase1(
        student_id=internal_student_id,
        project_title=project_title,
        problem_context=problem_context,
        problem_statement=problem_statement,
        main_question=main_question,
        specific_question_1=specific_question_1,
        specific_question_2=specific_question_2,
        specific_question_3=specific_question_3,
        literature_summary=literature_summary,
        resolution_other_context=resolution_other_context,
        planned_action=planned_action,
        proposed_duration_days=proposed_duration_days,
        document_path=document_path
    )

    db.add(new_item)
    await db.commit()
    await db.refresh(new_item)

    return {"id": new_item.id, "message": "Phase 1 created", "status": new_item.status.value}


@router.get("/student/{student_id}", response_model=List[Phase1Response])
async def get_student_phase1(student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.student_id == internal_student_id))
    items = result.scalars().all()
    return [
        {
            "id": i.id,
            "project_title": i.project_title,
            "problem_context": i.problem_context,
            "problem_statement": i.problem_statement,
            "main_question": i.main_question,
            "specific_question_1": i.specific_question_1,
            "specific_question_2": i.specific_question_2,
            "specific_question_3": i.specific_question_3,
            "literature_summary": i.literature_summary,
            "resolution_other_context": i.resolution_other_context,
            "planned_action": i.planned_action,
            "proposed_duration_days": i.proposed_duration_days,
            "document_path": i.document_path,
            "status": i.status.value,
            "created_at": i.created_at,
            "updated_at": i.updated_at
        }
        for i in items
    ]


@router.get("/{item_id}")
async def get_phase1(item_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    return {
        "id": item.id,
        "project_title": item.project_title,
        "problem_context": item.problem_context,
        "problem_statement": item.problem_statement,
        "main_question": item.main_question,
        "specific_question_1": item.specific_question_1,
        "specific_question_2": item.specific_question_2,
        "specific_question_3": item.specific_question_3,
        "literature_summary": item.literature_summary,
        "resolution_other_context": item.resolution_other_context,
        "planned_action": item.planned_action,
        "proposed_duration_days": item.proposed_duration_days,
        "document_path": item.document_path,
        "status": item.status.value,
        "created_at": item.created_at,
        "updated_at": item.updated_at
    }


@router.put("/{item_id}")
async def update_phase1(
    item_id: int,
    student_id: str = Form(...),
    project_title: Optional[str] = Form(None),
    problem_context: Optional[str] = Form(None),
    problem_statement: Optional[str] = Form(None),
    main_question: Optional[str] = Form(None),
    specific_question_1: Optional[str] = Form(None),
    specific_question_2: Optional[str] = Form(None),
    specific_question_3: Optional[str] = Form(None),
    literature_summary: Optional[str] = Form(None),
    resolution_other_context: Optional[str] = Form(None),
    planned_action: Optional[str] = Form(None),
    proposed_duration_days: Optional[int] = Form(None),
    document: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only draft items can be edited")

    if project_title:
        item.project_title = project_title
    if problem_context:
        item.problem_context = problem_context
    if problem_statement:
        item.problem_statement = problem_statement
    if main_question:
        item.main_question = main_question
    if specific_question_1:
        item.specific_question_1 = specific_question_1
    if specific_question_2:
        item.specific_question_2 = specific_question_2
    if specific_question_3:
        item.specific_question_3 = specific_question_3
    if literature_summary:
        item.literature_summary = literature_summary
    if resolution_other_context:
        item.resolution_other_context = resolution_other_context
    if planned_action:
        item.planned_action = planned_action
    if proposed_duration_days is not None:
        item.proposed_duration_days = proposed_duration_days

    if document:
        if item.document_path and os.path.exists(item.document_path):
            os.remove(item.document_path)
        file_extension = os.path.splitext(document.filename)[1]
        filename = f"{student_id}_{datetime.utcnow().timestamp()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(document.file, buffer)
        item.document_path = file_path

    await db.commit()
    await db.refresh(item)
    return {"message": "Phase1 updated", "id": item.id}


@router.delete("/{item_id}")
async def delete_phase1(item_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only draft items can be deleted")
    if item.document_path and os.path.exists(item.document_path):
        os.remove(item.document_path)
    await db.delete(item)
    await db.commit()
    return {"message": "Deleted"}


@router.post("/{item_id}/submit")
async def submit_phase1(item_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only draft items can be submitted")
    if not item.document_path:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot submit without document")
    item.status = PhaseStatus.SUBMITTED
    item.submitted_at = datetime.utcnow()
    await db.commit()
    await db.refresh(item)
    return {"message": "Submitted", "status": item.status.value}


# --- Summaries endpoints ---
@router.post("/{item_id}/summaries", status_code=status.HTTP_201_CREATED)
async def create_summary(
    item_id: int,
    entry_date: date = Form(...),
    action_taken: str = Form(..., max_length=100),
    reflection: str = Form(..., max_length=100),
    next_step: str = Form(..., max_length=100),
    student_id: str = Form(...),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Phase1 not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot add summaries unless Phase1 is in DRAFT")

    new_summary = Phase1Summary(
        phase1_id=item.id,
        entry_date=entry_date,
        action_taken=action_taken,
        reflection=reflection,
        next_step=next_step
    )
    db.add(new_summary)
    await db.commit()
    await db.refresh(new_summary)
    return {"id": new_summary.id, "message": "Summary created"}


@router.get("/{item_id}/summaries", response_model=List[SummaryResponse])
async def list_summaries(item_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase1Summary).join(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    summaries = result.scalars().all()
    return [
        {
            "id": s.id,
            "entry_date": s.entry_date,
            "action_taken": s.action_taken,
            "reflection": s.reflection,
            "next_step": s.next_step,
            "created_at": s.created_at,
            "updated_at": s.updated_at
        }
        for s in summaries
    ]


@router.get("/{item_id}/summaries/{summary_id}")
async def get_summary(item_id: int, summary_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase1Summary).join(ActionResearchPhase1).where(Phase1Summary.id == summary_id, ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    s = result.scalar_one_or_none()
    if not s:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Summary not found or no permission")
    return {
        "id": s.id,
        "entry_date": s.entry_date,
        "action_taken": s.action_taken,
        "reflection": s.reflection,
        "next_step": s.next_step,
        "created_at": s.created_at,
        "updated_at": s.updated_at
    }


@router.put("/{item_id}/summaries/{summary_id}")
async def update_summary(
    item_id: int,
    summary_id: int,
    entry_date: Optional[date] = Form(None),
    action_taken: Optional[str] = Form(None, max_length=100),
    reflection: Optional[str] = Form(None, max_length=100),
    next_step: Optional[str] = Form(None, max_length=100),
    student_id: str = Form(...),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Phase1 not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot edit summaries unless Phase1 is in DRAFT")

    result = await db.execute(select(Phase1Summary).where(Phase1Summary.id == summary_id, Phase1Summary.phase1_id == item_id))
    s = result.scalar_one_or_none()
    if not s:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Summary not found")

    if entry_date is not None:
        s.entry_date = entry_date
    if action_taken:
        s.action_taken = action_taken
    if reflection:
        s.reflection = reflection
    if next_step:
        s.next_step = next_step

    await db.commit()
    await db.refresh(s)
    return {"message": "Summary updated", "id": s.id}


@router.delete("/{item_id}/summaries/{summary_id}")
async def delete_summary(item_id: int, summary_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Phase1 not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot delete summaries unless Phase1 is in DRAFT")

    result = await db.execute(select(Phase1Summary).where(Phase1Summary.id == summary_id, Phase1Summary.phase1_id == item_id))
    s = result.scalar_one_or_none()
    if not s:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Summary not found")
    await db.delete(s)
    await db.commit()
    return {"message": "Summary deleted"}
