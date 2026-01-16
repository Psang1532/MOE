from fastapi import APIRouter

# explicit imports to avoid ambiguous package paths after refactor
from App.endpoints.user import router as user_router
from App.endpoints.enterprise.enterprise import router as enterprise_router
from App.endpoints.research.phase1 import router as phase1_router
from App.endpoints.research.phase2 import router as phase2_router
from App.endpoints.research.phase3 import router as phase3_router

router = APIRouter()
router.include_router(user_router)
router.include_router(enterprise_router)
router.include_router(phase1_router)
router.include_router(phase2_router)
router.include_router(phase3_router)
