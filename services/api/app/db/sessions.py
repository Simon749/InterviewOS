from datetime import datetime, timezone
import sqlite3
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, status

from app.db.database import get_db
from app.schemas.schemas import (
    QuestionCreate,
    QuestionOut,
    SessionCreate,
    SessionDetailOut,
    SessionOut,
    SessionUpdate,
)

router = APIRouter(prefix="/v1/sessions", tags=["sessions"])


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _row_to_session(row: sqlite3.Row) -> SessionOut:
    keys = row.keys()
    return SessionOut(
        id=row["id"],
        title=row["title"],
        role_target=row["role_target"],
        company=row["company"],
        mode=row["mode"],
        status=row["status"],
        notes=row["notes"],
        question_count=row["question_count"] if "question_count" in keys else 0,
        created_at=row["created_at"],
        updated_at=row["updated_at"],
    )


@router.get("", response_model=list[SessionOut])
def list_sessions(db: sqlite3.Connection = Depends(get_db)) -> list[SessionOut]:
    rows = db.execute(
        """
        SELECT s.*, COUNT(q.id) AS question_count
        FROM practice_sessions s
        LEFT JOIN session_questions q ON q.session_id = s.id
        GROUP BY s.id
        ORDER BY s.updated_at DESC
        """
    ).fetchall()
    return [_row_to_session(r) for r in rows]


@router.post("", response_model=SessionOut, status_code=status.HTTP_201_CREATED)
def create_session(payload: SessionCreate, db: sqlite3.Connection = Depends(get_db)) -> SessionOut:
    session_id = str(uuid4())
    now = _now_iso()
    db.execute(
        """
        INSERT INTO practice_sessions (id, title, role_target, company, mode, status, notes, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, 'active', ?, ?, ?)
        """,
        (
            session_id,
            payload.title.strip(),
            payload.role_target.strip(),
            payload.company.strip(),
            payload.mode,
            payload.notes,
            now,
            now,
        ),
    )
    db.commit()
    row = db.execute(
        "SELECT *, 0 AS question_count FROM practice_sessions WHERE id = ?", (session_id,)
    ).fetchone()
    return _row_to_session(row)


@router.get("/{session_id}", response_model=SessionDetailOut)
def get_session(session_id: str, db: sqlite3.Connection = Depends(get_db)) -> SessionDetailOut:
    row = db.execute(
        """
        SELECT s.*, COUNT(q.id) AS question_count
        FROM practice_sessions s
        LEFT JOIN session_questions q ON q.session_id = s.id
        WHERE s.id = ?
        GROUP BY s.id
        """,
        (session_id,),
    ).fetchone()
    if row is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")

    q_rows = db.execute(
        "SELECT * FROM session_questions WHERE session_id = ? ORDER BY created_at ASC",
        (session_id,),
    ).fetchall()
    questions = [
        QuestionOut(
            id=q["id"],
            session_id=q["session_id"],
            question_text=q["question_text"],
            user_answer=q["user_answer"],
            ai_feedback=q["ai_feedback"],
            score=q["score"],
            created_at=q["created_at"],
        )
        for q in q_rows
    ]
    base = _row_to_session(row)
    return SessionDetailOut(**base.model_dump(), questions=questions)


@router.patch("/{session_id}", response_model=SessionOut)
def update_session(
    session_id: str, payload: SessionUpdate, db: sqlite3.Connection = Depends(get_db)
) -> SessionOut:
    existing = db.execute("SELECT * FROM practice_sessions WHERE id = ?", (session_id,)).fetchone()
    if existing is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")

    updates = payload.model_dump(exclude_unset=True)
    if updates:
        updates["updated_at"] = _now_iso()
        set_clause = ", ".join(f"{col} = ?" for col in updates)
        values = list(updates.values()) + [session_id]
        db.execute(f"UPDATE practice_sessions SET {set_clause} WHERE id = ?", values)
        db.commit()

    row = db.execute(
        """
        SELECT s.*, COUNT(q.id) AS question_count
        FROM practice_sessions s
        LEFT JOIN session_questions q ON q.session_id = s.id
        WHERE s.id = ?
        GROUP BY s.id
        """,
        (session_id,),
    ).fetchone()
    return _row_to_session(row)


@router.delete("/{session_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_session(session_id: str, db: sqlite3.Connection = Depends(get_db)) -> None:
    cur = db.execute("DELETE FROM practice_sessions WHERE id = ?", (session_id,))
    db.commit()
    if cur.rowcount == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")


@router.post("/{session_id}/questions", response_model=QuestionOut, status_code=status.HTTP_201_CREATED)
def add_question(
    session_id: str, payload: QuestionCreate, db: sqlite3.Connection = Depends(get_db)
) -> QuestionOut:
    exists = db.execute("SELECT 1 FROM practice_sessions WHERE id = ?", (session_id,)).fetchone()
    if exists is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")

    question_id = str(uuid4())
    now = _now_iso()
    db.execute(
        """
        INSERT INTO session_questions (id, session_id, question_text, user_answer, ai_feedback, score, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            question_id,
            session_id,
            payload.question_text.strip(),
            payload.user_answer,
            payload.ai_feedback,
            payload.score,
            now,
        ),
    )
    db.execute("UPDATE practice_sessions SET updated_at = ? WHERE id = ?", (now, session_id))
    db.commit()

    return QuestionOut(
        id=question_id,
        session_id=session_id,
        question_text=payload.question_text.strip(),
        user_answer=payload.user_answer,
        ai_feedback=payload.ai_feedback,
        score=payload.score,
        created_at=now,
    )