from sqlalchemy.ext.asyncio import AsyncSession
from db.schema.add_enterprise import SocialEnterpriseProject, ProjectStatus, GradeLevel
from db.schema.add_user import User
from datetime import datetime
from app.services import common, storage
from app.repositories import enterprise_repo
from typing import Optional


async def create_project(
    db: AsyncSession,
    student_external_id: str,
    project_title: str,
    category: str,
    county: str,
    grade_level: str,
    idea_description: str,
    document
):
    # resolve student
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)

    # ensure student does not already have a project
    existing = await enterprise_repo.get_project_by_student(db, internal_student_id)
    if existing:
        raise common.BadRequestError("Student already has a project. Only one project per student is allowed.")

    # title uniqueness
    if await enterprise_repo.get_project_by_title_for_student(db, internal_student_id, project_title):
        raise common.ConflictError("You already have a project with this title")

    temp_path = None
    try:
        if document:
            temp_path = storage.save_file_temp(document, f"{student_external_id}")

        new_project = SocialEnterpriseProject(
            student_id=internal_student_id,
            project_title=project_title,
            category=category,
            county=county,
            grade_level=GradeLevel(grade_level),
            idea_description=idea_description,
            document_path=None
        )
        db.add(new_project)
        await db.commit()
        await db.refresh(new_project)

        # move file from temp to final
        if temp_path:
            final_path = storage.move_temp_to_uploads(temp_path, "enterprise")
            new_project.document_path = final_path
            await db.commit()
            await db.refresh(new_project)

        return new_project
    except Exception as e:
        # cleanup on failure
        if temp_path:
            storage.delete_file(temp_path)
        raise


async def update_project(
    db: AsyncSession,
    project_id: int,
    student_external_id: str,
    project_title: Optional[str] = None,
    category: Optional[str] = None,
    county: Optional[str] = None,
    grade_level: Optional[str] = None,
    idea_description: Optional[str] = None,
    document=None
):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    project = await enterprise_repo.get_project_by_id_and_student(db, project_id, internal_student_id)
    if not project:
        raise common.NotFoundError("Project not found or you don't have permission to edit it")
    if project.status != ProjectStatus.DRAFT:
        raise common.BadRequestError("Only draft projects can be updated")

    # title uniqueness check
    if project_title:
        if await enterprise_repo.get_project_by_title_for_student(db, internal_student_id, project_title, exclude_id=project_id):
            raise common.ConflictError("You already have another project with this title")
        project.project_title = project_title

    if category:
        project.category = category
    if county:
        project.county = county
    if grade_level:
        project.grade_level = GradeLevel(grade_level)
    if idea_description:
        project.idea_description = idea_description

    temp_path = None
    old_path = project.document_path
    try:
        if document:
            temp_path = storage.save_file_temp(document, f"{student_external_id}")

        await db.commit()
        await db.refresh(project)

        if temp_path:
            final_path = storage.move_temp_to_uploads(temp_path, "enterprise")
            # remove old file
            storage.delete_file(old_path)
            project.document_path = final_path
            await db.commit()
            await db.refresh(project)

        return project
    except Exception:
        if temp_path:
            storage.delete_file(temp_path)
        raise


async def submit_project(db: AsyncSession, project_id: int, student_external_id: str):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    project = await enterprise_repo.get_project_by_id_and_student(db, project_id, internal_student_id)
    if not project:
        raise common.NotFoundError("Project not found or you don't have permission to submit it")
    if project.status != ProjectStatus.DRAFT:
        raise common.BadRequestError("Project has already been submitted")
    if not project.document_path:
        raise common.BadRequestError("Cannot submit project without a document attachment")
    project.status = ProjectStatus.SUBMITTED
    project.submitted_at = datetime.utcnow()
    await db.commit()
    await db.refresh(project)
    return project


async def delete_project(db: AsyncSession, project_id: int, student_external_id: str):
    internal_student_id = await common.resolve_student_internal_id(student_external_id, db)
    project = await enterprise_repo.get_project_by_id_and_student(db, project_id, internal_student_id)
    if not project:
        raise common.NotFoundError("Project not found or you don't have permission to delete it")
    if project.status != ProjectStatus.DRAFT:
        raise common.BadRequestError("Only draft projects can be deleted")

    # delete associated file
    try:
        if project.document_path:
            storage.delete_file(project.document_path)
    except Exception:
        pass

    await db.delete(project)
    await db.commit()
    return None
