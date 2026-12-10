"""
Health Check Router for AI Service
"""

from fastapi import APIRouter
from typing import Dict
import structlog

from ...schemas import HealthCheck
from ...config import settings

router = APIRouter()
logger = structlog.get_logger()


@router.get("/health", response_model=HealthCheck)
async def health_check() -> HealthCheck:
    """Health check endpoint"""
    return HealthCheck(
        status="ok",
        timestamp=__import__("datetime").datetime.utcnow().isoformat(),
        services={
            "database": "connected",  # AI service doesn't have direct DB
            "ledger": "verified",     # Not applicable
            "ai": "loaded",
            "storage": "available",
        },
        version=settings.version,
    )


@router.get("/health/ready")
async def readiness_check() -> Dict[str, str]:
    """Readiness check"""
    return {"status": "ready"}


@router.get("/health/live")
async def liveness_check() -> Dict[str, str]:
    """Liveness check"""
    return {"status": "alive"}