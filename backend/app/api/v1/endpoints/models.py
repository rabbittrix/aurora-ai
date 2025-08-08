"""
Model Management Endpoints for AuroraAI
Handles model listing, switching, and information
"""

from fastapi import APIRouter, HTTPException, Depends, Request
from typing import List
import logging

from app.models.chat import ModelInfo, ModelSwitchRequest, ModelSwitchResponse
from app.services.ollama_service import OllamaService

logger = logging.getLogger(__name__)
router = APIRouter()

def get_ollama_service(request: Request) -> OllamaService:
    """Dependency to get Ollama service from app state"""
    return request.app.state.ollama_service

@router.get("/", response_model=List[ModelInfo])
async def list_models(
    ollama_service: OllamaService = Depends(get_ollama_service)
):
    """
    Get list of available models
    """
    try:
        models = await ollama_service.get_models_info()
        
        # Mark current model as active
        for model in models:
            model.is_active = (model.name == ollama_service.current_model)
        
        return models
        
    except Exception as e:
        logger.error(f"Error listing models: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch models")

@router.get("/current")
async def get_current_model(
    ollama_service: OllamaService = Depends(get_ollama_service)
):
    """
    Get currently active model
    """
    return {
        "current_model": ollama_service.current_model,
        "available_models": ollama_service.available_models
    }

@router.post("/switch", response_model=ModelSwitchResponse)
async def switch_model(
    request: ModelSwitchRequest,
    ollama_service: OllamaService = Depends(get_ollama_service)
):
    """
    Switch to a different model
    """
    try:
        previous_model = ollama_service.current_model
        success = await ollama_service.switch_model(request.model_name)
        
        if success:
            return ModelSwitchResponse(
                success=True,
                previous_model=previous_model,
                current_model=request.model_name,
                message=f"Successfully switched from {previous_model} to {request.model_name}"
            )
        else:
            raise HTTPException(
                status_code=400, 
                detail=f"Model {request.model_name} not available"
            )
            
    except Exception as e:
        logger.error(f"Error switching model: {e}")
        raise HTTPException(status_code=500, detail="Failed to switch model")

@router.get("/{model_name}/info")
async def get_model_info(
    model_name: str,
    ollama_service: OllamaService = Depends(get_ollama_service)
):
    """
    Get detailed information about a specific model
    """
    try:
        info = await ollama_service.get_model_info(model_name)
        
        if info:
            return info
        else:
            raise HTTPException(status_code=404, detail="Model not found")
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error getting model info: {e}")
        raise HTTPException(status_code=500, detail="Failed to get model information")

@router.post("/{model_name}/pull")
async def pull_model(
    model_name: str,
    ollama_service: OllamaService = Depends(get_ollama_service)
):
    """
    Pull a new model from Ollama registry
    """
    try:
        success = await ollama_service.pull_model(model_name)
        
        if success:
            return {
                "success": True,
                "message": f"Successfully pulled model {model_name}",
                "model_name": model_name
            }
        else:
            raise HTTPException(
                status_code=400,
                detail=f"Failed to pull model {model_name}"
            )
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error pulling model: {e}")
        raise HTTPException(status_code=500, detail="Failed to pull model")

@router.post("/refresh")
async def refresh_models(
    ollama_service: OllamaService = Depends(get_ollama_service)
):
    """
    Refresh the list of available models
    """
    try:
        models = await ollama_service.get_models_info()
        return {
            "success": True,
            "message": f"Refreshed {len(models)} models",
            "models": [model.name for model in models]
        }
        
    except Exception as e:
        logger.error(f"Error refreshing models: {e}")
        raise HTTPException(status_code=500, detail="Failed to refresh models")