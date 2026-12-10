"""
AutoArchives AI Service
FastAPI application for fraud detection, vehicle appraisal, and OCR extraction
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, HTTPException, Security, status
from fastapi.security import APIKeyHeader
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import structlog
import os

from .config import settings
from .fraud.router import router as fraud_router
from .appraisal.router import router as appraisal_router
from .ocr.router import router as ocr_router
from .health.router import router as health_router

# Configure structured logging
structlog.configure(
    processors=[
        structlog.stdlib.filter_by_level,
        structlog.stdlib.add_logger_name,
        structlog.stdlib.add_log_level,
        structlog.stdlib.PositionalArgumentsFormatter(),
        structlog.processors.TimeStamper(fmt="iso"),
        structlog.processors.StackInfoRenderer(),
        structlog.processors.format_exc_info,
        structlog.processors.UnicodeDecoder(),
        structlog.processors.JSONRenderer(),
    ],
    wrapper_class=structlog.stdlib.BoundLogger,
    logger_factory=structlog.stdlib.LoggerFactory(),
    cache_logger_on_first_use=True,
)

logger = structlog.get_logger()

# API Key security
api_key_header = APIKeyHeader(name="X-API-Key", auto_error=False)


async def verify_api_key(api_key: str = Security(api_key_header)) -> str:
    """Verify API key for service-to-service communication"""
    if settings.ai_service_key and api_key != settings.ai_service_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid API key",
        )
    return api_key


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan - load models on startup"""
    logger.info("starting_ai_service", version=settings.version)
    # Load models here when implemented
    # await load_models()
    yield
    logger.info("shutting_down_ai_service")


app = FastAPI(
    title="AutoArchives AI Service",
    description="Fraud detection, vehicle appraisal, and OCR for AutoArchives platform",
    version=settings.version,
    lifespan=lifespan,
    docs_url="/docs" if settings.debug else None,
    redoc_url="/redoc" if settings.debug else None,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health_router)
app.include_router(fraud_router, prefix="/assess", tags=["fraud"], dependencies=[Depends(verify_api_key)])
app.include_router(appraisal_router, prefix="/assess", tags=["appraisal"], dependencies=[Depends(verify_api_key)])
app.include_router(ocr_router, prefix="/extract", tags=["ocr"], dependencies=[Depends(verify_api_key)])


@app.get("/")
async def root():
    return {
        "service": "AutoArchives AI",
        "version": settings.version,
        "status": "running",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "src.main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug,
        log_config=None,  # Use structlog
    )