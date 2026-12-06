const API_BASE = 'http://127.0.0.1:8000';

export type HealthStatus = { status: 'ok'; app: string; version: string };

export async function getHealth(): Promise<HealthStatus> {
  const response = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(2500) });
  if (!response.ok) throw new Error(`API returned ${response.status}`);
  return response.json() as Promise<HealthStatus>;
}
