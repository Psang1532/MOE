from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
import os
import shutil
import json
from db import get_db
from db.schema.add_phase3 import ActionResearchPhase3
from db.schema.add_phase2 import Phase2Entry, Phase2Status
from db.schema.add_phase1 import ActionResearchPhase1
from db.schema.add_user import User, UserType
from settings import settings

router = APIRouter(prefix="/phase3", tags=["action_research_phase3"])

UPLOAD_DIR = os.path.join(settings.UPLOAD_BASE, "phase3")
os.makedirs(UPLOAD_DIR, exist_ok=True)


class Phase3Response(BaseModel):
    id: int
    phase2_id: int
    final_reflection: str
    comparison_with_other_research: Optional[str]
    situation_change: Optional[str]
    how_would_do_differently: Optional[str]
    impact_of_project: Optional[str]
    references: Optional[List[str]]
    uploads: Optional[List[str]]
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
async def create_phase3(
    phase2_id: int = Form(...),
    final_reflection: str = Form(..., max_length=255),
    comparison_with_other_research: Optional[str] = Form(None, max_length=255),
    situation_change: Optional[str] = Form(None, max_length=255),
    how_would_do_differently: Optional[str] = Form(None, max_length=255),
    impact_of_project: Optional[str] = Form(None, max_length=255),
    references: Optional[str] = Form(None),
    uploads: Optional[List[UploadFile]] = File(None),
    student_id: str = Form(...),
    db: AsyncSession = Depends(get_db)
):
    internal_student_id = await _resolve_student_internal_id(student_id, db)

    # Ensure Phase2 exists and is APPROVED and belongs to student
    result = await db.execute(select(Phase2Entry).where(Phase2Entry.id == phase2_id))
    phase2 = result.scalar_one_or_none()
    if not phase2:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Phase2 not found")
    if phase2.phase1 is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Phase2 missing parent Phase1")
    if phase2.phase1.student_id != internal_student_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No permission for this Phase2")
    if phase2.status != Phase2Status.APPROVED:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot create Phase3 unless Phase2 is approved")

    # Ensure one final submission per phase2
    existing = await db.execute(select(ActionResearchPhase3).where(ActionResearchPhase3.phase2_id == phase2_id))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Final submission already exists for this Phase2")

    # Parse references: accept JSON array string or comma-separated list
    references_list = None
    if references:
        try:
            parsed = json.loads(references)
            if isinstance(parsed, list):
                references_list = [str(x) for x in parsed]
            else:
                references_list = [str(parsed)]
        except Exception:
            # fallback to comma-separated
            references_list = [r.strip() for r in references.split(",") if r.strip()]

    saved_paths = []
    if uploads:
        if len(uploads) > 4:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="A maximum of 4 files are allowed")
        for f in uploads:
            file_extension = os.path.splitext(f.filename)[1]
            filename = f"p2_{phase2_id}_final_{student_id}_{datetime.utcnow().timestamp()}{file_extension}"
            file_path = os.path.join(UPLOAD_DIR, filename)
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(f.file, buffer)
            saved_paths.append(file_path)

    new_item = ActionResearchPhase3(
        phase2_id=phase2_id,
        final_reflection=final_reflection,
        comparison_with_other_research=comparison_with_other_research,
        situation_change=situation_change,
        how_would_do_differently=how_would_do_differently,
        impact_of_project=impact_of_project,
        references=references_list,
        uploads=saved_paths
    )
    db.add(new_item)
    await db.commit()
    await db.refresh(new_item)
    return {"id": new_item.id, "message": "Phase3 final submission created"}


@router.get("/{phase2_id}", response_model=Phase3Response)
async def get_phase3(phase2_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase3).join(Phase2Entry).join(ActionResearchPhase1).where(ActionResearchPhase3.phase2_id == phase2_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    return {
        "id": item.id,
        "phase2_id": item.phase2_id,
        "final_reflection": item.final_reflection,
        "comparison_with_other_research": item.comparison_with_other_research,
        "situation_change": item.situation_change,
        "how_would_do_differently": item.how_would_do_differently,
        "impact_of_project": item.impact_of_project,
        "references": item.references,
        "uploads": item.uploads,
        "created_at": item.created_at,
        "updated_at": item.updated_at
    }


@router.delete("/{phase2_id}")
async def delete_phase3(phase2_id: int, student_id: str, db: AsyncSession = Depends(get_db)):
    internal_student_id = await _resolve_student_internal_id(student_id, db)
    result = await db.execute(select(ActionResearchPhase3).join(Phase2Entry).join(ActionResearchPhase1).where(ActionResearchPhase3.phase2_id == phase2_id, ActionResearchPhase1.student_id == internal_student_id))
    item = result.scalar_one_or_none()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found or no permission")
    # remove uploaded files
    if item.uploads:
        for p in item.uploads:
            try:
                if p and os.path.exists(p):
                    os.remove(p)
            except Exception:
                pass
    await db.delete(item)
    await db.commit()
    return {"message": "Final submission deleted"}
