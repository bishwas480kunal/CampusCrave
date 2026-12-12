from fastapi.testclient import TestClient
from app.main import app
from app.core.config import get_settings

client = TestClient(app)

def test_health():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    settings = get_settings()
    assert response.json() == {"status": "ok", "service": settings.app_name, "version": settings.app_version}

def test_unknown_route():
    assert client.get("/api/v1/not-found").status_code == 404

def test_contract():
    schema = app.openapi()
    assert "/api/v1/health" in schema["paths"]
    assert "HealthResponse" in schema["components"]["schemas"]
