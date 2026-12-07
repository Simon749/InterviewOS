from app.schemas.schemas import SessionCreate, QuestionCreate

def test_create_and_list_sessions(client):
    # Create a session
    payload = SessionCreate(
        title="Test Session",
        role_target="Backend Engineer",
        company="TestCorp",
        mode="mock",
        notes="Test notes"
    )
    response = client.post("/v1/sessions", json=payload.model_dump())
    assert response.status_code == 201
    data = response.json()
    session_id = data["id"]
    assert data["title"] == "Test Session"
    assert data["status"] == "active"

    # List sessions
    response = client.get("/v1/sessions")
    assert response.status_code == 200
    sessions = response.json()
    assert len(sessions) == 1
    assert sessions[0]["id"] == session_id

def test_get_session_detail_and_add_question(client):
    # Create session first
    payload = SessionCreate(title="Detail Test", role_target="Dev", company="C", mode="mock", notes="")
    session = client.post("/v1/sessions", json=payload.model_dump()).json()
    session_id = session["id"]

    # Add a question
    q_payload = QuestionCreate(
        question_text="What is FastAPI?",
        user_answer="A framework",
        ai_feedback="Good start",
        score=8
    )
    response = client.post(f"/v1/sessions/{session_id}/questions", json=q_payload.model_dump())
    assert response.status_code == 201
    assert response.json()["question_text"] == "What is FastAPI?"

    # Get detail
    response = client.get(f"/v1/sessions/{session_id}")
    assert response.status_code == 200
    detail = response.json()
    assert len(detail["questions"]) == 1
    assert detail["questions"][0]["score"] == 8
def test_update_and_delete_session(client):
    # Create
    payload = SessionCreate(title="Delete Me", role_target="Dev", company="C", mode="mock", notes="")
    session = client.post("/v1/sessions", json=payload.model_dump()).json()
    session_id = session["id"]

    # Update (rename)
    response = client.patch(f"/v1/sessions/{session_id}", json={"title": "Renamed"})
    assert response.status_code == 200
    assert response.json()["title"] == "Renamed"

    # Delete
    response = client.delete(f"/v1/sessions/{session_id}")
    assert response.status_code == 204

    # Verify gone
    response = client.get(f"/v1/sessions/{session_id}")
    assert response.status_code == 404