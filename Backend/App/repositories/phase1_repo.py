from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from db.schema.add_phase1 import ActionResearchPhase1, Phase1Summary


async def get_phase1_for_student_one(session: AsyncSession, student_id: int):
    result = await session.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.student_id == student_id))
    return result.scalar_one_or_none()


async def get_phase1_by_id_and_student(session: AsyncSession, item_id: int, student_id: int):
    result = await session.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id, ActionResearchPhase1.student_id == student_id))
    return result.scalar_one_or_none()


async def get_phase1_by_id(session: AsyncSession, item_id: int):
    result = await session.execute(select(ActionResearchPhase1).where(ActionResearchPhase1.id == item_id))
    return result.scalar_one_or_none()


async def list_phase1_summaries(session: AsyncSession, phase1_id: int):
    result = await session.execute(select(Phase1Summary).where(Phase1Summary.phase1_id == phase1_id))
    return result.scalars().all()


async def get_phase1_summary(session: AsyncSession, summary_id: int, phase1_id: int):
    result = await session.execute(select(Phase1Summary).where(Phase1Summary.id == summary_id, Phase1Summary.phase1_id == phase1_id))
    return result.scalar_one_or_none()
