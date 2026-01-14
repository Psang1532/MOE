from fastapi import APIRouter
from App.endpoints import user, enterprise

router = APIRouter()
router.include_router(user.router)
router.include_router(enterprise.router)
