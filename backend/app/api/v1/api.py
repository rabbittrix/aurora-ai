"""
API Router for AuroraAI v1
"""

from fastapi import APIRouter

from app.api.v1.endpoints import chat, models, feedback, finetune, analytics

api_router = APIRouter()

# Include all endpoint routers
api_router.include_router(chat.router, prefix="/chat", tags=["chat"])
api_router.include_router(models.router, prefix="/models", tags=["models"])
api_router.include_router(feedback.router, prefix="/feedback", tags=["feedback"])
api_router.include_router(finetune.router, prefix="/finetune", tags=["fine-tuning"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["analytics"])