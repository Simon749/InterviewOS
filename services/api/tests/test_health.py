from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_returns_ok() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_capabilities_report_capture_inactive() -> None:
    response = client.get("/v1/capabilities")
    assert response.status_code == 200
    assert response.json()["capture_active"] is False
