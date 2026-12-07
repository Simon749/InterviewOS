from datetime import datetime, timezone
import sqlite3

from fastapi import APIRouter, Depends

from app.core.config import settings as env_settings
from app.db.database import get_db
from app.schemas.schemas import SettingsOut, SettingsUpdate

router = APIRouter(prefix="/v1/settings", tags=["settings"])

DEFAULTS = {
    "ai_mode": env_settings.ai_mode,
    "ollama_base_url": env_settings.ollama_base_url,
    "ollama_model": env_settings.ollama_model,
    "cloud_provider": "none",
    "default_role": "Full-Stack Software Engineer",
}


def _read_settings(db: sqlite3.Connection) -> SettingsOut:
    rows = db.execute("SELECT key, value FROM app_settings").fetchall()
    merged = dict(DEFAULTS)
    for row in rows:
        if row["key"] in merged:
            merged[row["key"]] = row["value"]
    return SettingsOut(**merged)


@router.get("", response_model=SettingsOut)
def get_settings(db: sqlite3.Connection = Depends(get_db)) -> SettingsOut:
    return _read_settings(db)


@router.put("", response_model=SettingsOut)
def update_settings(payload: SettingsUpdate, db: sqlite3.Connection = Depends(get_db)) -> SettingsOut:
    updates = payload.model_dump(exclude_none=True)
    now = datetime.now(timezone.utc).isoformat()
    for key, value in updates.items():
        db.execute(
            """
            INSERT INTO app_settings (key, value, updated_at)
            VALUES (?, ?, ?)
            ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
            """,
            (key, str(value), now),
        )
    db.commit()
    return _read_settings(db)