# Desktop app

React/Vite renderer and Electron main/preload process. The current scaffold is a dashboard shell; capture is deliberately not implemented yet.

Before production, add an Electron build pipeline that compiles `electron/main.ts` and `electron/preload.ts` into `dist-electron/`, then package with electron-builder. Keep `contextIsolation`, `nodeIntegration: false`, and a restrictive CSP.
