from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from db.schema.add_enterprise import SocialEnterpriseProject


async def get_project_by_student(session: AsyncSession, student_id: int):
    result = await session.execute(select(SocialEnterpriseProject).where(SocialEnterpriseProject.student_id == student_id))
    return result.scalar_one_or_none()


async def get_project_by_id_and_student(session: AsyncSession, project_id: int, student_id: int):
    result = await session.execute(select(SocialEnterpriseProject).where(SocialEnterpriseProject.id == project_id, SocialEnterpriseProject.student_id == student_id))
    return result.scalar_one_or_none()


async def get_project_by_title_for_student(session: AsyncSession, student_id: int, project_title: str, exclude_id: int = None):
    q = select(SocialEnterpriseProject).where(SocialEnterpriseProject.student_id == student_id, SocialEnterpriseProject.project_title == project_title)
    if exclude_id:
        q = q.where(SocialEnterpriseProject.id != exclude_id)
    result = await session.execute(q)
    return result.scalar_one_or_none()


async def list_projects_by_student(session: AsyncSession, student_id: int):
    result = await session.execute(select(SocialEnterpriseProject).where(SocialEnterpriseProject.student_id == student_id))
    return result.scalars().all()
