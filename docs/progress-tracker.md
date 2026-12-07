# Progress Tracker

## Current status
- [x] Product scope and v1 boundaries defined
- [x] High-level architecture documented
- [x] Repository structure created
- [x] Security/privacy defaults documented
- [x] Dependencies installed
- [x] Desktop shell verified on Windows (dashboard renders, "API Online" pill confirmed)
- [x] FastAPI health endpoint verified (`/health` + `/v1/capabilities` return 200)

## Current milestone
Milestone 1 — Desktop shell and session management

## Next actions
1. Add a real view/router in the desktop (Dashboard / Practice Sessions / Settings / Knowledge / Coding). Unimplemented pages show an honest "planned" state.
2. Expand `lib/api.ts` into a typed client covering sessions CRUD, settings, and capabilities.
3. Make the API pill poll `/health` on an interval so Online/Offline stays accurate if uvicorn dies.
4. Build the Practice Sessions page: list, create (title/role/company/mode), detail view with questions, pause/end via PATCH, delete.
5. Wire the dashboard "Start session" button to real session creation + live status.
6. Build the Settings page: GET/PUT `/v1/settings` (AI mode, Ollama URL/model, default role).
7. Add API tests for session + settings CRUD (temp DB); run ruff; add a lint step.
8. Run Milestone 1 acceptance checklist: app starts with API off (shows Offline, no crash), CRUD round-trips persist to SQLite, no capture ever starts.
9. Update `progress-tracker.md` + `design.md` when done (definition-of-done).

## Known limitations
This scaffold does not yet implement live audio capture, screen capture, cloud/local model calls, persistent storage, or code execution. These are separate milestones requiring permission, security and test coverage.