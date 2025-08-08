"""
AuroraAI Backend - Main FastAPI Application
Next-generation AI assistant with hybrid fine-tuning and RLHF capabilities
"""

import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.logging import setup_logging
from app.core.database import init_db
from app.api.v1.api import api_router
from app.services.ollama_service import OllamaService

# Setup logging
setup_logging()
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan events"""
    # Startup
    logger.info("🚀 Starting AuroraAI Backend...")
    
    try:
        # Initialize database
        await init_db()
        
        # Initialize Ollama service
        ollama_service = OllamaService()
        await ollama_service.initialize()
        app.state.ollama_service = ollama_service
        
        logger.info("✅ AuroraAI Backend started successfully")
        
    except Exception as e:
        logger.error(f"❌ Failed to start AuroraAI Backend: {e}")
        raise
    
    yield
    
    # Shutdown
    logger.info("🛑 Shutting down AuroraAI Backend...")

# Create FastAPI application
app = FastAPI(
    title="AuroraAI Backend",
    description="Next-generation AI assistant with hybrid fine-tuning and RLHF capabilities",
    version="1.0.0",
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url="/redoc" if settings.DEBUG else None,
    lifespan=lifespan
)

# Add middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_HOSTS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

if settings.ENVIRONMENT == "production":
    app.add_middleware(
        TrustedHostMiddleware,
        allowed_hosts=settings.ALLOWED_HOSTS
    )

# Include API routes
app.include_router(api_router, prefix="/api/v1")

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "AuroraAI Backend API",
        "version": "1.0.0",
        "status": "operational",
        "docs": "/docs" if settings.DEBUG else "disabled"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    try:
        # Check Ollama service
        ollama_service = app.state.ollama_service
        ollama_status = await ollama_service.health_check()
        
        return {
            "status": "healthy",
            "services": {
                "ollama": ollama_status,
                "database": "operational"
            }
        }
    except Exception as e:
        logger.error(f"Health check failed: {e}")
        raise HTTPException(status_code=503, detail="Service unavailable")

@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    """Global exception handler"""
    logger.error(f"Unhandled exception: {exc}")
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"}
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level="info"
    )