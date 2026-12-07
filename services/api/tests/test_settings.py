def test_get_and_update_settings(client):
    # Get current settings (whatever the .env default is)
    response = client.get("/v1/settings")
    assert response.status_code == 200
    data = response.json()
    initial_ai_mode = data["ai_mode"]

    # Update to a known value
    update_payload = {
        "ai_mode": "local",
        "ollama_model": "llama3:8b",
        "default_role": "Frontend Dev"
    }
    response = client.put("/v1/settings", json=update_payload)
    assert response.status_code == 200
    updated = response.json()

    assert updated["ai_mode"] == "local"
    assert updated["ollama_model"] == "llama3:8b"
    assert updated["default_role"] == "Frontend Dev"
    # Unchanged fields should remain
    assert updated["cloud_provider"] == "none"

    # Restore original value so subsequent runs start clean
    client.put("/v1/settings", json={"ai_mode": initial_ai_mode})