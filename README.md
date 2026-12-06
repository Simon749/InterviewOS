# InterviewOS

A permission-based, hybrid-AI desktop interview preparation and copilot workspace. The first release supports practice sessions and interviews where AI assistance is explicitly permitted.

## Stack
- Desktop: Electron + Vite + React + TypeScript
- API: Python 3.11+ + FastAPI + Pydantic
- Local AI adapter: Ollama (optional)
- Cloud AI adapter: provider-neutral interface (credentials supplied by the user)
- Storage: SQLite for v1; PostgreSQL/pgvector is a later migration option

## Repository layout
See `docs/ARCHITECTURE.md` and `docs/PROJECT_STRUCTURE.md`.

## Quick start (Windows PowerShell)
Prerequisites: Node.js 22 LTS, Python 3.11+, Git. Install Ollama only if you want local model inference.

```powershell
# Desktop dependencies
cd apps/desktop
npm install

# In another terminal: API environment
cd ../../services/api
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -e ".[dev]"
Copy-Item .env.example .env
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

# In a third terminal: desktop app
cd ../../apps/desktop
npm run dev
```

The desktop starter expects the API at `http://127.0.0.1:8000`. The UI remains useful as a static shell if the API is not running.

## Safety and privacy defaults
- Audio/screen capture is off until the user explicitly starts a session and grants OS/browser permission.
- A persistent, visible capture status is required while capture is active.
- No stealth, monitoring-evasion, or recording-bypass features.
- No automatic answer submission or automated interview impersonation.
- Store only what the user chooses to retain; provide session deletion/export before production release.
- Do not commit API keys, recordings, transcripts, CVs, or personal data.

## Current status
Architecture and initial scaffold. Audio/video capture, provider integrations, database persistence, authentication, packaging and tests are intentionally staged for later milestones.

Electron dev/build scripts use `electron-vite`. Run `npm run dev` from `apps/desktop` to start the desktop shell. `npm run build:dir` builds unpackaged app assets; `npm run build` also invokes electron-builder to create a Windows installer.
