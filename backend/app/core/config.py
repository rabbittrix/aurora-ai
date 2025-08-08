"""
Configuration settings for AuroraAI Backend
"""

import os
from typing import List
from pydantic_settings import BaseSettings
from pydantic import Field

class Settings(BaseSettings):
    # Application
    APP_NAME: str = "AuroraAI Backend"
    VERSION: str = "1.0.0"
    DEBUG: bool = Field(default=False, env="DEBUG")
    ENVIRONMENT: str = Field(default="development", env="ENVIRONMENT")
    
    # Server
    HOST: str = Field(default="0.0.0.0", env="HOST")
    PORT: int = Field(default=8000, env="PORT")
    
    # Security
    SECRET_KEY: str = Field(default="your-secret-key-change-in-production", env="SECRET_KEY")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    ALLOWED_HOSTS: List[str] = Field(default=["*"], env="ALLOWED_HOSTS")
    
    # Database
    DATABASE_URL: str = Field(default="sqlite:///./auroraai.db", env="DATABASE_URL")
    
    # Ollama
    OLLAMA_BASE_URL: str = Field(default="http://localhost:11434", env="OLLAMA_BASE_URL")
    OLLAMA_TIMEOUT: int = Field(default=300, env="OLLAMA_TIMEOUT")
    
    # AI Models
    DEFAULT_MODEL: str = Field(default="llama3:latest", env="DEFAULT_MODEL")
    AVAILABLE_MODELS: List[str] = Field(
        default=[
            "llama3:latest",
            "mistral:latest", 
            "deepseek-llm:latest",
            "deepseek-coder-v2",
            "codellama:13b",
            "qwen2.5-coder:14b",
            "gemma3:27b"
        ],
        env="AVAILABLE_MODELS"
    )
    
    # Fine-tuning
    LORA_RANK: int = Field(default=16, env="LORA_RANK")
    LORA_ALPHA: int = Field(default=32, env="LORA_ALPHA")
    LORA_DROPOUT: float = Field(default=0.1, env="LORA_DROPOUT")
    
    # Logging
    LOG_LEVEL: str = Field(default="INFO", env="LOG_LEVEL")
    LOG_FILE: str = Field(default="auroraai.log", env="LOG_FILE")
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()