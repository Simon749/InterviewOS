import tempfile
from collections.abc import Generator
from pathlib import Path
import sqlite3
import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.db.database import get_db, SCHEMA


@pytest.fixture()
def client():
    """Provides a TestClient with a fully isolated temp SQLite database."""
    with tempfile.TemporaryDirectory() as tmp_dir:
        db_path = Path(tmp_dir) / "test_interviewos.db"

        def override_get_db() -> Generator[sqlite3.Connection, None, None]:
            conn = sqlite3.connect(str(db_path), check_same_thread=False)
            conn.row_factory = sqlite3.Row
            conn.execute("PRAGMA foreign_keys = ON")
            conn.executescript(SCHEMA)
            conn.commit()
            try:
                yield conn
            finally:
                conn.close()

        app.dependency_overrides[get_db] = override_get_db

        with TestClient(app) as test_client:
            yield test_client

        app.dependency_overrides.clear()


@pytest.fixture(autouse=True)
def _filter_warnings():
    import warnings
    warnings.filterwarnings("ignore", category=DeprecationWarning, module="starlette.testclient")