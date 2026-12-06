# Implementation Plan

## Milestone 0 — Foundation (current scaffold)
- [x] Define scope, architecture, data boundaries and security defaults.
- [x] Create Electron/React and FastAPI starter structure.
- [ ] Install dependencies and run desktop + API locally.
- [ ] Add linting, formatting, type checking and CI.

## Milestone 1 — Desktop shell and session management
- Navigation: Dashboard, Practice Sessions, Knowledge, History, Settings.
- Create/pause/end practice session.
- Visible session mode and capture status.
- SQLite migrations and session CRUD.
- Acceptance: app starts without API; API health is shown accurately; no capture begins automatically.

## Milestone 2 — Audio transcription
- Explicit microphone permission and user-started capture.
- Streaming audio adapter and Whisper implementation.
- Transcript segments with timestamps; pause/stop controls.
- Acceptance: permission denied is handled; capture indicator stays visible; no audio is persisted by default.

## Milestone 3 — Visual question understanding
- User-selected window/display capture with OS permission.
- OCR adapter (PaddleOCR) and optional vision-model adapter.
- Image preview and user confirmation before sending content to cloud AI.
- Acceptance: capture source and provider are visible; cloud upload requires opt-in; stop control works.

## Milestone 4 — AI orchestration
- Provider-neutral interface and Ollama adapter.
- Optional cloud adapter behind explicit settings and consent.
- Question categorization and answer-outline generation.
- Acceptance: provider selection is deterministic, errors are surfaced, and local-only mode makes no cloud calls.

## Milestone 5 — Personal knowledge base
- Import CV and project summaries; editable facts with source references.
- Search/retrieval and user correction workflow.
- Learning notes and review queue.
- Acceptance: generated claims can be traced to user-approved facts; no invented experience.

## Milestone 6 — Programming practice coach
- Exercise statement parser, hints/explanations, complexity discussion and test-case generation.
- Disposable isolated execution sandbox, disabled network, resource/time limits.
- Acceptance: arbitrary code never runs inside the API process; tests are repeatable and results are explainable.

## Milestone 7 — Analytics and release
- Topic coverage, practice trends and export/delete controls.
- Windows packaging, signing, crash reporting opt-in and upgrade strategy.
- Threat model review, dependency audit and end-to-end tests.

## Definition of done for every milestone
1. Acceptance criteria pass.
2. Unit/integration tests added.
3. No secrets or personal data in logs or Git.
4. Data flows and cloud-provider use are documented.
5. User-visible error and permission states are tested.
6. `design.md` and `progress-tracker.md` updated.
