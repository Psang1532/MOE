from sqlalchemy.ext.asyncio import AsyncSession
from db.schema.add_phase1 import ActionResearchPhase1, PhaseStatus, Phase1Summary
from datetime import datetime
from typing import Optional
from app.services import common, storage
from app.repositories import phase1_repo


async def create_phase1(
    db: AsyncSession,
    student_external_id: str,
    project_title: str,
    problem_context: str,
    problem_statement: str,
    main_question: str,
    specific_question_1: Optional[str],
    specific_question_2: Optional[str],
    specific_question_3: Optional[str],
    literature_summary: Optional[str],
    resolution_other_context: Optional[str],
    planned_action: Optional[str],
    proposed_duration_days: Optional[int],
    document
):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)

    # Only one Phase1 project per student
    if await phase1_repo.get_phase1_for_student_one(db, internal_student_id):
        raise common.BadRequestError("Student already has a Phase 1 project")

    temp_path = None
    try:
        if document:
            temp_path = storage.save_file_temp(document, f"{student_external_id}")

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
            document_path=None
        )
        db.add(new_item)
        await db.commit()
        await db.refresh(new_item)

        if temp_path:
            final_path = storage.move_temp_to_uploads(temp_path, "phase1")
            new_item.document_path = final_path
            await db.commit()
            await db.refresh(new_item)

        return new_item
    except Exception:
        if temp_path:
            storage.delete_file(temp_path)
        raise


async def update_phase1(
    db: AsyncSession,
    item_id: int,
    student_external_id: str,
    project_title: Optional[str] = None,
    problem_context: Optional[str] = None,
    problem_statement: Optional[str] = None,
    main_question: Optional[str] = None,
    specific_question_1: Optional[str] = None,
    specific_question_2: Optional[str] = None,
    specific_question_3: Optional[str] = None,
    literature_summary: Optional[str] = None,
    resolution_other_context: Optional[str] = None,
    planned_action: Optional[str] = None,
    proposed_duration_days: Optional[int] = None,
    document=None
):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    item = await phase1_repo.get_phase1_by_id_and_student(db, item_id, internal_student_id)
    if not item:
        raise common.NotFoundError("Not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise common.BadRequestError("Only draft items can be edited")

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

    temp_path = None
    old_path = item.document_path
    try:
        if document:
            temp_path = storage.save_file_temp(document, f"{student_external_id}")

        await db.commit()
        await db.refresh(item)

        if temp_path:
            final_path = storage.move_temp_to_uploads(temp_path, "phase1")
            storage.delete_file(old_path)
            item.document_path = final_path
            await db.commit()
            await db.refresh(item)

        return item
    except Exception:
        if temp_path:
            storage.delete_file(temp_path)
        raise


async def submit_phase1(db: AsyncSession, item_id: int, student_external_id: str):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    item = await phase1_repo.get_phase1_by_id_and_student(db, item_id, internal_student_id)
    if not item:
        raise common.NotFoundError("Not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise common.BadRequestError("Only draft items can be submitted")
    if not item.document_path:
        raise common.BadRequestError("Cannot submit without document")
    item.status = PhaseStatus.SUBMITTED
    item.submitted_at = datetime.utcnow()
    await db.commit()
    await db.refresh(item)
    return item


# --- summaries ---
async def create_summary(db: AsyncSession, phase1_id: int, entry_date, action_taken: str, reflection: str, next_step: str, student_external_id: str):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    item = await phase1_repo.get_phase1_by_id_and_student(db, phase1_id, internal_student_id)
    if not item:
        raise common.NotFoundError("Phase1 not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise common.BadRequestError("Cannot add summaries unless Phase1 is in DRAFT")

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
    return new_summary


async def list_summaries(db: AsyncSession, phase1_id: int, student_external_id: str):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    item = await phase1_repo.get_phase1_by_id_and_student(db, phase1_id, internal_student_id)
    if not item:
        raise common.NotFoundError("Phase1 not found or no permission")
    return await phase1_repo.list_phase1_summaries(db, phase1_id)


async def get_summary(db: AsyncSession, phase1_id: int, summary_id: int, student_external_id: str):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    item = await phase1_repo.get_phase1_by_id_and_student(db, phase1_id, internal_student_id)
    if not item:
        raise common.NotFoundError("Phase1 not found or no permission")
    s = await phase1_repo.get_phase1_summary(db, summary_id, phase1_id)
    if not s:
        raise common.NotFoundError("Summary not found")
    return s


async def update_summary(db: AsyncSession, phase1_id: int, summary_id: int, entry_date, action_taken: Optional[str], reflection: Optional[str], next_step: Optional[str], student_external_id: str):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    item = await phase1_repo.get_phase1_by_id_and_student(db, phase1_id, internal_student_id)
    if not item:
        raise common.NotFoundError("Phase1 not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise common.BadRequestError("Cannot edit summaries unless Phase1 is in DRAFT")

    s = await phase1_repo.get_phase1_summary(db, summary_id, phase1_id)
    if not s:
        raise common.NotFoundError("Summary not found")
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
    return s


async def delete_summary(db: AsyncSession, phase1_id: int, summary_id: int, student_external_id: str):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    item = await phase1_repo.get_phase1_by_id_and_student(db, phase1_id, internal_student_id)
    if not item:
        raise common.NotFoundError("Phase1 not found or no permission")
    if item.status != PhaseStatus.DRAFT:
        raise common.BadRequestError("Cannot delete summaries unless Phase1 is in DRAFT")
    s = await phase1_repo.get_phase1_summary(db, summary_id, phase1_id)
    if not s:
        raise common.NotFoundError("Summary not found")
    await db.delete(s)
    await db.commit()
    return None
