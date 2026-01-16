from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
import os
import shutil
from db import get_db
from db.schema.add_phase2 import Phase2Entry, Phase2Status
from db.schema.add_phase1 import ActionResearchPhase1
from db.schema.add_phase2 import Phase2Summary
from datetime import datetime, date
from db.schema.add_user import User, UserType
from settings import settings

router = APIRouter(prefix="/phase2", tags=["action_research_phase2"])

UPLOAD_DIR = os.path.join(settings.UPLOAD_BASE, "phase2")
os.makedirs(UPLOAD_DIR, exist_ok=True)


class Phase2CreateResponse(BaseModel):
    id: int
    message: str


class Phase2Response(BaseModel):
    id: int
    phase1_id: int
    question_index: int
    action_taken: str
    duration_days: Optional[int]
    observed_outcomes: Optional[str]
    evidence_path: Optional[str]
    reflection: Optional[str]
    status: str
    created_at: datetime
    updated_at: datetime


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
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Student not found")
    if user.user_type != UserType.STUDENT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="User is not a student")
    return user.id


@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_phase2(
    phase1_id: int = Form(...),
    question_index: int = Form(...),
    action_taken: str = Form(..., max_length=100),
    duration_days: Optional[int] = Form(None),
    observed_outcomes: Optional[str] = Form(None),
    reflection: Optional[str] = Form(None),
    student_id: str = Form(...),
    evidence: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)

    # Verify Phase1 exists and is APPROVED and belongs to student
    result = await db.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == phase1_id))
    phase1 = result.scalar_one_or_none()
    if not phase1:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Phase1 not found")
    if phase1.student_id != internal_student_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No permission for this Phase1")
    # Check Phase1 is APPROVED
    if phase1.status.value != 'approved':
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot create Phase2 unless Phase1 is approved")

    evidence_path = None
    if evidence:
        file_extension = os.path.splitext(evidence.filename)[1]
        filename = f"p1_{phase1_id}_q{question_index}_{student_id}_{datetime.utcnow().timestamp()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(evidence.file, buffer)
        evidence_path = file_path

    new_item = Phase2Entry(
        phase1_id=phase1_id,
        question_index=question_index,
        action_taken=action_taken,
        duration_days=duration_days,
        observed_outcomes=observed_outcomes,
        evidence_path=evidence_path,
        reflection=reflection
    )
    db.add(new_item)
    await db.commit()
    await db.refresh(new_item)
    return {"id": new_item.id, "message": "Phase2 entry created"}


@router.get("/phase1/{phase1_id}", response_model=List[Phase2Response])
async def list_phase2_for_phase1(phase1_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Entry).join(ActionResearchPhase1).where(ActionResearchPhase1.id == phase1_id, ActionResearchPhase1.student_id == internal_student_id))
    items = result.scalars().all()
    return [
        {
            "id": i.id,
            "phase1_id": i.phase1_id,
            "question_index": i.question_index,
            "action_taken": i.action_taken,
            "duration_days": i.duration_days,
            "observed_outcomes": i.observed_outcomes,
            "evidence_path": i.evidence_path,
            "reflection": i.reflection,
            "status": i.status.value,
            "created_at": i.created_at,
            "updated_at": i.updated_at
        }
        for i in items
    ]


@router.get("/{entry_id}")
async def get_phase2_entry(entry_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Entry).join(ActionResearchPhase1).where(Phase2Entry.id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    return {
        "id": item.id,
        "phase1_id": item.phase1_id,
        "question_index": item.question_index,
        "action_taken": item.action_taken,
        "duration_days": item.duration_days,
        "observed_outcomes": item.observed_outcomes,
        "evidence_path": item.evidence_path,
        "reflection": item.reflection,
        "status": item.status.value,
        "created_at": item.created_at,
        "updated_at": item.updated_at
    }


@router.put("/{entry_id}")
async def update_phase2_entry(
    entry_id: int,
    student_id: str = Form(...),
    action_taken: Optional[str] = Form(None, max_length=100),
    duration_days: Optional[int] = Form(None),
    observed_outcomes: Optional[str] = Form(None),
    reflection: Optional[str] = Form(None),
    evidence: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Entry).join(ActionResearchPhase1).where(Phase2Entry.id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    if item.status != Phase2Status.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only draft entries can be edited")

    if action_taken:
        item.action_taken = action_taken
    if duration_days is not None:
        item.duration_days = duration_days
    if observed_outcomes is not None:
        item.observed_outcomes = observed_outcomes
    if reflection is not None:
        item.reflection = reflection

    if evidence:
        if item.evidence_path and os.path.exists(item.evidence_path):
            os.remove(item.evidence_path)
        file_extension = os.path.splitext(evidence.filename)[1]
        filename = f"p2_{entry_id}_{student_id}_{datetime.utcnow().timestamp()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(evidence.file, buffer)
        item.evidence_path = file_path

    await db.commit()
    await db.refresh(item)
    return {"message": "Phase2 entry updated", "id": item.id}


@router.delete("/{entry_id}")
async def delete_phase2_entry(entry_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Entry).join(ActionResearchPhase1).where(Phase2Entry.id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    if item.status != Phase2Status.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only draft entries can be deleted")
    if item.evidence_path and os.path.exists(item.evidence_path):
        os.remove(item.evidence_path)
    await db.delete(item)
    await db.commit()
    return {"message": "Deleted"}


@router.post("/{entry_id}/submit")
async def submit_phase2_entry(entry_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Entry).join(ActionResearchPhase1).where(Phase2Entry.id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    if item.status != Phase2Status.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only draft entries can be submitted")
    item.status = Phase2Status.SUBMITTED
    item.submitted_at = datetime.utcnow()
    await db.commit()
    await db.refresh(item)
    return {"message": "Submitted", "status": item.status.value}


# --- Summaries endpoints ---
@router.post("/{entry_id}/summaries", status_code=status.HTTP_201_CREATED)
async def create_summary(
    entry_id: int,
    entry_date: date = Form(...),
    action_taken: str = Form(..., max_length=100),
    reflection: str = Form(..., max_length=100),
    next_step: str = Form(..., max_length=100),
    student_id: str = Form(...),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Entry).join(ActionResearchPhase1).where(Phase2Entry.id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Phase2 entry not found or no permission")
    if item.status != Phase2Status.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot add summaries unless Phase2 entry is in DRAFT")

    new_summary = Phase2Summary(
        phase2_id=item.id,
        entry_date=entry_date,
        action_taken=action_taken,
        reflection=reflection,
        next_step=next_step
    )
    db.add(new_summary)
    await db.commit()
    await db.refresh(new_summary)
    return {"id": new_summary.id, "message": "Summary created"}


@router.get("/{entry_id}/summaries", response_model=List[SummaryResponse])
async def list_summaries(entry_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Summary).join(Phase2Entry).join(ActionResearchPhase1).where(Phase2Summary.phase2_id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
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


@router.get("/{entry_id}/summaries/{summary_id}")
async def get_summary(entry_id: int, summary_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Summary).join(Phase2Entry).join(ActionResearchPhase1).where(Phase2Summary.id == summary_id, Phase2Entry.id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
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


@router.put("/{entry_id}/summaries/{summary_id}")
async def update_summary(
    entry_id: int,
    summary_id: int,
    entry_date: Optional[date] = Form(None),
    action_taken: Optional[str] = Form(None, max_length=100),
    reflection: Optional[str] = Form(None, max_length=100),
    next_step: Optional[str] = Form(None, max_length=100),
    student_id: str = Form(...),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    # Check ownership and parent status
    result = await db.execute(select(Phase2Entry).join(ActionResearchPhase1).where(Phase2Entry.id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Phase2 entry not found or no permission")
    if item.status != Phase2Status.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot edit summaries unless Phase2 entry is in DRAFT")

    result = await db.execute(select(Phase2Summary).where(Phase2Summary.id == summary_id, Phase2Summary.phase2_id == entry_id))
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


@router.delete("/{entry_id}/summaries/{summary_id}")
async def delete_summary(entry_id: int, summary_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(Phase2Entry).join(ActionResearchPhase1).where(Phase2Entry.id == entry_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Phase2 entry not found or no permission")
    if item.status != Phase2Status.DRAFT:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot delete summaries unless Phase2 entry is in DRAFT")

    result = await db.execute(select(Phase2Summary).where(Phase2Summary.id == summary_id, Phase2Summary.phase2_id == entry_id))
    s = result.scalar_one_or_none()
    if not s:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Summary not found")
    await db.delete(s)
    await db.commit()
    return {"message": "Summary deleted"}
