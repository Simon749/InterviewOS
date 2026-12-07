const API_BASE = 'http://127.0.0.1:8000';

// --- Types (mirrored from Pydantic schemas) ---

export type HealthStatus = { status: 'ok'; app: string; version: string };

export type Capabilities = {
  ai_mode: string;
  modules: Record<string, string>;
  capture_active: boolean;
};

export type SessionOut = {
  id: string;
  title: string;
  role_target: string;
  company: string;
  mode: string;
  status: string;
  notes: string;
  question_count: number;
  created_at: string;
  updated_at: string;
};

export type SessionCreate = {
  title: string;
  role_target: string;
  company: string;
  mode: string;
  notes: string;
};

export type SessionUpdate = {
  title?: string;
  role_target?: string;
  company?: string;
  mode?: string;
  status?: string;
  notes?: string;
};

export type QuestionOut = {
  id: string;
  session_id: string;
  question_text: string;
  user_answer: string;
  ai_feedback: string;
  score: number | null;
  created_at: string;
};

export type QuestionCreate = {
  question_text: string;
  user_answer?: string;
  ai_feedback?: string;
  score?: number | null;
};

export type SessionDetailOut = SessionOut & { questions: QuestionOut[] };

export type SettingsOut = {
  ai_mode: string;
  ollama_base_url: string;
  ollama_model: string;
  cloud_provider: string;
  default_role: string;
};

export type SettingsUpdate = {
  ai_mode?: string;
  ollama_base_url?: string;
  ollama_model?: string;
  cloud_provider?: string;
  default_role?: string;
};

// --- Helper ---

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    signal: AbortSignal.timeout(2500),
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });
  if (!response.ok) throw new Error(`API ${path} returned ${response.status}`);
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

// --- Endpoints ---

export async function getHealth(): Promise<HealthStatus> {
  return apiFetch<HealthStatus>('/health');
}

export async function getCapabilities(): Promise<Capabilities> {
  return apiFetch<Capabilities>('/v1/capabilities');
}

export async function listSessions(): Promise<SessionOut[]> {
  return apiFetch<SessionOut[]>('/v1/sessions');
}

export async function createSession(payload: SessionCreate): Promise<SessionOut> {
  return apiFetch<SessionOut>('/v1/sessions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getSession(id: string): Promise<SessionDetailOut> {
  return apiFetch<SessionDetailOut>(`/v1/sessions/${id}`);
}

export async function updateSession(id: string, payload: SessionUpdate): Promise<SessionOut> {
  return apiFetch<SessionOut>(`/v1/sessions/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteSession(id: string): Promise<void> {
  return apiFetch<void>(`/v1/sessions/${id}`, { method: 'DELETE' });
}

export async function addQuestion(sessionId: string, payload: QuestionCreate): Promise<QuestionOut> {
  return apiFetch<QuestionOut>(`/v1/sessions/${sessionId}/questions`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getSettings(): Promise<SettingsOut> {
  return apiFetch<SettingsOut>('/v1/settings');
}

export async function updateSettings(payload: SettingsUpdate): Promise<SettingsOut> {
  return apiFetch<SettingsOut>('/v1/settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}