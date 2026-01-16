from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from db.schema.add_user import User, UserType


class NotFoundError(Exception):
    pass


class ForbiddenError(Exception):
    pass


class ConflictError(Exception):
    pass


class BadRequestError(Exception):
    pass


async def resolve_student_internal_id(student_id_external: str, db: AsyncSession) -> int:
    result = await db.execute(select(User).where(User.student_id == student_id_external))
    user = result.scalar_one_or_none()
    if not user:
        raise NotFoundError("Student not found")
    if user.user_type != UserType.STUDENT:
        raise BadRequestError("User is not a student")
    return user.id
