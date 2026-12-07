from typing import Literal, Optional

from pydantic import BaseModel, Field


class SessionCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    role_target: str = Field(default="", max_length=120)
    company: str = Field(default="", max_length=120)
    mode: Literal["mock", "live_assist", "coding"] = "mock"
    notes: str = Field(default="", max_length=4000)
    status: Optional[str] = None  


class SessionUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    role_target: str | None = Field(default=None, max_length=120)
    company: str | None = Field(default=None, max_length=120)
    status: Literal["active", "completed", "archived"] | None = None
    notes: str | None = Field(default=None, max_length=4000)


class QuestionCreate(BaseModel):
    question_text: str = Field(..., min_length=1, max_length=4000)
    user_answer: str = Field(default="", max_length=10000)
    ai_feedback: str = Field(default="", max_length=10000)
    score: int | None = Field(default=None, ge=0, le=100)


class QuestionOut(BaseModel):
    id: str
    session_id: str
    question_text: str
    user_answer: str
    ai_feedback: str
    score: int | None
    created_at: str


class SessionOut(BaseModel):
    id: str
    title: str
    role_target: str
    company: str
    mode: str
    status: str
    notes: str
    question_count: int = 0
    created_at: str
    updated_at: str


class SessionDetailOut(SessionOut):
    questions: list[QuestionOut] = []


class SettingsUpdate(BaseModel):
    ai_mode: Literal["local", "hybrid", "cloud"] | None = None
    ollama_base_url: str | None = Field(default=None, max_length=255)
    ollama_model: str | None = Field(default=None, max_length=120)
    cloud_provider: Literal["none", "openai", "anthropic", "gemini"] | None = None
    default_role: str | None = Field(default=None, max_length=120)


class SettingsOut(BaseModel):
    ai_mode: str
    ollama_base_url: str
    ollama_model: str
    cloud_provider: str
    default_role: str