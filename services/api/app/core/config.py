from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_env: str = "development"
    app_name: str = "InterviewOS API"
    app_version: str = "0.1.0"
    host: str = "127.0.0.1"
    port: int = 8000
    ai_mode: str = "hybrid"
    ollama_base_url: str = "http://127.0.0.1:11434"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


settings = Settings()
