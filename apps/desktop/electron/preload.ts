import { contextBridge } from 'electron';

// Expose only narrow, reviewed capabilities. Do not expose ipcRenderer or Node APIs.
contextBridge.exposeInMainWorld('interviewOS', {
  appVersion: '0.1.0',
});
