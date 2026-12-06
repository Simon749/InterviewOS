# Project Structure

```text
interviewos/
├── apps/
│   └── desktop/
│       ├── electron/              # Main process and secure preload bridge
│       ├── src/
│       │   ├── components/        # Shared UI components
│       │   ├── features/
│       │   │   ├── dashboard/
│       │   │   ├── capture/
│       │   │   ├── transcription/
│       │   │   ├── knowledge/
│       │   │   └── practice/
│       │   └── lib/               # API client and shared utilities
│       ├── package.json
│       └── vite.config.ts
├── services/
│   └── api/
│       ├── app/
│       │   ├── api/               # HTTP routes
│       │   ├── core/              # Settings and app lifecycle
│       │   ├── schemas/            # Pydantic contracts
│       │   ├── services/           # AI, sessions, knowledge, etc.
│       │   └── main.py
│       ├── tests/
│       ├── pyproject.toml
│       └── .env.example
├── docs/
├── infra/
├── scripts/
├── .gitignore
└── README.md
```
