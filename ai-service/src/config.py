"""
AI Service Configuration
"""

from pydantic_settings import BaseSettings
from typing import List
from functools import lru_cache


class Settings(BaseSettings):
    # Service
    host: str = "0.0.0.0"
    port: int = 8000
    debug: bool = False
    version: str = "0.1.0"

    # Security
    ai_service_key: str = ""

    # CORS
    cors_origins: List[str] = ["http://localhost:5173", "http://localhost:3000"]

    # Model paths (stored in S3, downloaded at runtime)
    fraud_model_path: str = "/models/fraud-v1.0.0.joblib"
    appraisal_model_path: str = "/models/appraisal-v1.0.0.joblib"
    ocr_model_path: str = "/models/ocr-v1.0.0.pt"

    # LLM (for narrative generation)
    llm_provider: str = "local"  # local, openai, anthropic
    llm_model: str = "llama3"
    llm_api_key: str = ""
    llm_base_url: str = "http://localhost:11434/v1"

    # Core API (for callbacks)
    core_api_url: str = "http://localhost:3000"
    core_api_key: str = ""

    # Storage
    s3_endpoint: str = ""
    s3_bucket: str = ""
    s3_access_key: str = ""
    s3_secret_key: str = ""
    s3_region: str = "auto"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = False


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()