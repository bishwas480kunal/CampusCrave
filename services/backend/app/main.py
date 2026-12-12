from fastapi import FastAPI
from app.api.v1.router import router
from app.core.config import get_settings

settings = get_settings()
app = FastAPI(
    title=settings.app_name, version=settings.app_version,
    docs_url=None if settings.app_env == "production" else "/docs",
    redoc_url=None if settings.app_env == "production" else "/redoc",
    openapi_url=None if settings.app_env == "production" else "/openapi.json",
)
app.include_router(router, prefix="/api/v1")
