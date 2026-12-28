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

export class RequestError extends Error {
  constructor(readonly status: number) {
    super(`Request failed: ${status}`);
  }
}

async function post(path: string, body: unknown): Promise<Response> {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new RequestError(res.status);
  return res;
}

export async function sendContact(message: ContactMessage): Promise<void> {
  await post('/contact', message);
}

export interface ChatTurn { role: 'user' | 'assistant'; text: string }

/** `history` is earlier questions and answers in pairs, so follow-ups make sense. */
export async function askChat(message: string, history: ChatTurn[]): Promise<string> {
  const res = await post('/chat', { message, history });
  const data: unknown = await res.json();
  const reply = (data as { reply?: unknown } | null)?.reply;
  if (typeof reply !== 'string') throw new Error('Unexpected chat response');
  return reply;
}
