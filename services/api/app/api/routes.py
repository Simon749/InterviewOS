from fastapi import APIRouter

from app.core.config import settings

router = APIRouter()


@router.get("/health", tags=["system"])
async def health() -> dict[str, str]:
    return {"status": "ok", "app": settings.app_name, "version": settings.app_version}


@router.get("/v1/capabilities", tags=["system"])
async def capabilities() -> dict[str, object]:
    return {
        "ai_mode": settings.ai_mode,
        "modules": {
            "sessions": "planned",
            "transcription": "planned",
            "visual_understanding": "planned",
            "knowledge_base": "planned",
            "coding_practice": "planned",
        },
        "capture_active": False,
    }
