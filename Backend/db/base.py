from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from settings import settings
from db.schema.add_user import Base
from db.schema.add_enterprise import SocialEnterpriseProject  # Import to register model
from db.schema.add_phase1 import ActionResearchPhase1  # Register Phase1 model
from db.schema.add_phase2 import Phase2Entry  # Register Phase2 model
from db.schema.add_phase3 import ActionResearchPhase3  # Register Phase3 model

engine = create_async_engine(settings.DATABASE_URL, echo=False)
async_session_maker = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

async def get_db():
    async with async_session_maker() as session:
        yield session
