from functools import lru_cache
from pathlib import Path
from typing import Literal
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=Path(__file__).resolve().parents[2] / ".env",
        env_file_encoding="utf-8", extra="ignore",
    )
    app_name: str = "CampusPulse API"
    app_version: str = "0.1.0"
    app_env: Literal["development", "test", "production"] = "development"

@lru_cache
def get_settings() -> Settings:
    return Settings()
