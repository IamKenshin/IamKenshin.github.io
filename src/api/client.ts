// The only file that talks to your backend.
// VITE_ variables are built into the public bundle: never put secrets in them.

const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

export const isBackendConfigured = API_URL !== '';

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
  /** Spam trap: people never see this field, so the server should drop any message that fills it. */
  website: string;
}

async function post(path: string, body: unknown): Promise<Response> {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res;
}

export async function sendContact(message: ContactMessage): Promise<void> {
  await post('/contact', message);
}

export async function askChat(message: string): Promise<string> {
  const res = await post('/chat', { message });
  const data: unknown = await res.json();
  const reply = (data as { reply?: unknown } | null)?.reply;
  if (typeof reply !== 'string') throw new Error('Unexpected chat response');
  return reply;
}
