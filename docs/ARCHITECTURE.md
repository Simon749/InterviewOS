# InterviewOS Architecture

## 1. Product scope
InterviewOS is a desktop learning and assistance workspace. It supports (a) mock/practice interviews and (b) real interviews only when the employer/platform permits AI assistance and the user follows its disclosure and recording rules. The user remains the interview participant and makes all final decisions.

## 2. High-level architecture

```mermaid
flowchart TB
  UI[Electron + React UI] --> PRE[Preload bridge: allow-listed IPC]
  PRE --> MAIN[Electron main process]
  UI --> API[FastAPI on localhost]
  API --> ORCH[AI orchestration service]
  ORCH --> ROUTER[Provider router]
  ROUTER --> LOCAL[Ollama adapter]
  ROUTER --> CLOUD[Cloud model adapter]
  API --> STT[Speech transcription adapter]
  API --> VISION[OCR / vision adapter]
  API --> KB[Knowledge service]
  KB --> DB[(SQLite v1)]
  API --> PRACTICE[Practice / code evaluation service]
```

## 3. Desktop responsibilities
- Session lifecycle and visible capture indicator.
- User-controlled permission flow for microphone and screen/window sources.
- Session transcript and question review UI.
- Settings for AI provider, local/cloud preference, retention and data export.
- Secure IPC only; never expose Node.js APIs directly to the renderer.

## 4. Backend responsibilities
- FastAPI REST endpoints and WebSocket events.
- Session orchestration, transcription normalization and question classification.
- Provider-neutral model interface with local/cloud routing.
- Knowledge retrieval over user-approved CV/project notes.
- Practice exercise analysis and sandboxed test execution (later milestone).

## 5. Hybrid AI routing
Use local inference for privacy-sensitive/basic tasks when a suitable local model is installed. Use cloud inference for tasks where the user has enabled a provider and explicitly configured credentials. Routing must be configurable and observable. Never silently upload screen images, audio, transcripts or personal documents to a cloud provider.

Suggested policy:
1. Local-first for OCR, embeddings and lightweight classification where quality is adequate.
2. Cloud only when enabled in Settings and the user has opted in to sending the relevant content.
3. Show the selected provider and data category before a session begins.
4. Redact secrets and credentials from logs.
5. Provide a no-cloud mode.

## 6. Core domain modules
- `sessions`: create, pause, end and delete practice sessions.
- `capture`: permission state and capture-source metadata; capture implementation is user-initiated and visibly indicated.
- `transcription`: audio-to-text adapters, timestamps and speaker labels where available.
- `question_intelligence`: classify behavioural, technical, coding, system-design and reasoning questions.
- `knowledge`: user-owned CV, project summaries, skills and learning notes.
- `reasoning`: generate explanations, outlines and practice feedback.
- `code_coach`: explain code, design test cases and evaluate practice exercises in an isolated sandbox.
- `analytics`: topic coverage, practice history and improvement trends.

## 7. Data model (v1)
- `Session(id, mode, started_at, ended_at, retention_policy)`
- `TranscriptSegment(id, session_id, start_ms, end_ms, speaker, text)`
- `Question(id, session_id, source_segment_ids, category, prompt, status)`
- `AnswerDraft(id, question_id, provider, content, created_at, user_feedback)`
- `KnowledgeDocument(id, title, kind, content, created_at, updated_at)`
- `LearningNote(id, topic, mistake, correction, rationale, source_session_id)`
- `AppSetting(key, value)`

Do not store raw audio or screen images by default. Retention and deletion controls are required before enabling persistent capture storage.

## 8. Security
- Electron `contextIsolation: true`, `nodeIntegration: false`, sandbox enabled where compatible.
- Strict Content Security Policy; no remote content in privileged windows.
- Allow-list IPC methods and validate every payload.
- Bind local API to `127.0.0.1`; add an origin/token check before production.
- Keep secrets in OS credential storage or environment variables; never in renderer storage or source control.
- Validate file imports; limit file size/type; scan or reject executable content.
- Code execution must use a disposable, network-disabled sandbox with resource/time limits. Do not execute arbitrary code in the API process.
- Visible capture indicator; OS permission prompts; stop control always available.

## 9. Observability
Structured logs must exclude transcript/audio/image contents by default. Record operational events, provider latency, token usage and errors without personal content. Add opt-in diagnostics only.

## 10. Deployment
Development: Electron Vite dev server + local FastAPI process.
Production: package Electron with electron-builder; bundle or install the API as a managed sidecar. Sign Windows installers before broad distribution. Keep model downloads optional and user-selected.
