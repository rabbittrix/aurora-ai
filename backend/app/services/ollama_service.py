"""
Ollama Service for AuroraAI
Handles communication with local Ollama models
"""

import aiohttp
import asyncio
import logging
from typing import Dict, List, Optional, Any
from datetime import datetime
import time

from app.core.config import settings

logger = logging.getLogger(__name__)

class OllamaService:
    def __init__(self):
        self.base_url = settings.OLLAMA_BASE_URL
        self.timeout = settings.OLLAMA_TIMEOUT
        self.current_model = settings.DEFAULT_MODEL
        self.available_models = []
        self.session: Optional[aiohttp.ClientSession] = None

    async def initialize(self):
        """Initialize the Ollama service"""
        try:
            self.session = aiohttp.ClientSession(
                timeout=aiohttp.ClientTimeout(total=self.timeout)
            )
            
            # Check if Ollama is running
            await self.health_check()
            
            # Load available models
            await self.refresh_models()
            
            logger.info(f"✅ Ollama service initialized with {len(self.available_models)} models")
            
        except Exception as e:
            logger.error(f"❌ Failed to initialize Ollama service: {e}")
            raise

    async def health_check(self) -> str:
        """Check if Ollama service is healthy"""
        try:
            async with self.session.get(f"{self.base_url}/api/tags") as response:
                if response.status == 200:
                    return "healthy"
                else:
                    return "unhealthy"
        except Exception as e:
            logger.error(f"Ollama health check failed: {e}")
            return "unhealthy"

    async def refresh_models(self):
        """Refresh the list of available models"""
        try:
            async with self.session.get(f"{self.base_url}/api/tags") as response:
                if response.status == 200:
                    data = await response.json()
                    self.available_models = [model["name"] for model in data.get("models", [])]
                    logger.info(f"Refreshed models: {self.available_models}")
                else:
                    logger.warning(f"Failed to refresh models: {response.status}")
                    
        except Exception as e:
            logger.error(f"Error refreshing models: {e}")

    async def get_models_info(self):
        """Get list of available models with info"""
        from app.models.chat import ModelInfo
        
        try:
            async with self.session.get(f"{self.base_url}/api/tags") as response:
                if response.status == 200:
                    data = await response.json()
                    models = []
                    for model_data in data.get("models", []):
                        model_info = ModelInfo(
                            name=model_data["name"],
                            display_name=model_data["name"],
                            description=f"Ollama model: {model_data['name']}",
                            is_available=True,
                            size=model_data.get("size", "Unknown")
                        )
                        models.append(model_info)
                    
                    # Update internal list
                    self.available_models = [model.name for model in models]
                    logger.info(f"Retrieved {len(models)} models")
                    return models
                else:
                    logger.warning(f"Failed to get models: {response.status}")
                    return []
                    
        except Exception as e:
            logger.error(f"Error getting models info: {e}")
            return []

    async def generate_response(
        self,
        message: str,
        model: str = None,
        conversation_id: str = "default",
        temperature: float = 0.7,
        max_tokens: int = 2048,
        system_prompt: str = None
    ) -> Dict[str, Any]:
        """Generate a response using Ollama"""
        
        if not model:
            model = self.current_model
            
        start_time = time.time()
        
        try:
            # Prepare the request payload
            payload = {
                "model": model,
                "prompt": message,
                "stream": False,
                "options": {
                    "temperature": temperature,
                    "num_predict": max_tokens,
                }
            }
            
            if system_prompt:
                payload["system"] = system_prompt

            # Make the request to Ollama
            async with self.session.post(
                f"{self.base_url}/api/generate",
                json=payload
            ) as response:
                
                if response.status == 200:
                    data = await response.json()
                    response_time = time.time() - start_time
                    
                    return {
                        "response": data.get("response", ""),
                        "model": model,
                        "tokens_used": data.get("eval_count", 0),
                        "response_time": response_time,
                        "model_info": {
                            "load_duration": data.get("load_duration", 0),
                            "prompt_eval_count": data.get("prompt_eval_count", 0),
                            "eval_count": data.get("eval_count", 0),
                        }
                    }
                else:
                    error_text = await response.text()
                    raise Exception(f"Ollama API error: {response.status} - {error_text}")
                    
        except Exception as e:
            logger.error(f"Error generating response: {e}")
            raise

    async def get_model_info(self, model_name: str) -> Optional[Dict[str, Any]]:
        """Get information about a specific model"""
        try:
            async with self.session.post(
                f"{self.base_url}/api/show",
                json={"name": model_name}
            ) as response:
                
                if response.status == 200:
                    return await response.json()
                else:
                    logger.warning(f"Failed to get model info for {model_name}: {response.status}")
                    return None
                    
        except Exception as e:
            logger.error(f"Error getting model info: {e}")
            return None

    async def switch_model(self, model_name: str) -> bool:
        """Switch to a different model"""
        try:
            if model_name in self.available_models:
                self.current_model = model_name
                logger.info(f"Switched to model: {model_name}")
                return True
            else:
                logger.warning(f"Model {model_name} not available")
                return False
                
        except Exception as e:
            logger.error(f"Error switching model: {e}")
            return False

    async def pull_model(self, model_name: str) -> bool:
        """Pull a new model from Ollama registry"""
        try:
            async with self.session.post(
                f"{self.base_url}/api/pull",
                json={"name": model_name}
            ) as response:
                
                if response.status == 200:
                    # Refresh models list after successful pull
                    await self.refresh_models()
                    logger.info(f"Successfully pulled model: {model_name}")
                    return True
                else:
                    logger.error(f"Failed to pull model {model_name}: {response.status}")
                    return False
                    
        except Exception as e:
            logger.error(f"Error pulling model: {e}")
            return False

    async def close(self):
        """Close the aiohttp session"""
        if self.session:
            await self.session.close()