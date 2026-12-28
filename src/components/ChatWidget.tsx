import { useEffect, useRef, useState, type FormEvent } from 'react';
import { askChat, isBackendConfigured, RequestError, type ChatTurn } from '../api/client';
import { profile } from '../data/resume';

interface Message { from: 'me' | 'bot'; text: string }

const GREETING: Message = { from: 'bot', text: 'Hi! Ask me about Ryan’s experience, skills or projects.' };
const SUGGESTIONS = ['AWS experience?', 'Has he led a team?'];
// The backend accepts at most 3 earlier exchanges, each entry up to 2,000 characters.
const HISTORY_TURNS = 6;

export function ChatWidget({ open, onToggle }: { open: boolean; onToggle: (open: boolean) => void }) {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  // Held in memory only, so a refresh or closing the tab clears it.
  const [history, setHistory] = useState<ChatTurn[]>([]);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open]);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const add = (m: Message) => setMessages((all) => [...all, m]);
    add({ from: 'me', text: question });
    setDraft('');
    if (!isBackendConfigured) {
      return add({ from: 'bot', text: `I’m not connected yet. For now, you can email ${profile.email}.` });
    }
    setBusy(true);
    try {
      const answer = await askChat(question, history);
      add({ from: 'bot', text: answer });
      setHistory((all) => [
        ...all,
        { role: 'user' as const, text: question },
        { role: 'assistant' as const, text: answer.slice(0, 2000) },
      ].slice(-HISTORY_TURNS));
    } catch (error) {
      const limited = error instanceof RequestError && error.status === 429;
      const sorry = limited ? 'I’ve reached my question limit for now.' : 'Sorry, I couldn’t answer that.';
      add({ from: 'bot', text: `${sorry} You can email ${profile.email}.` });
    } finally {
      setBusy(false);
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(draft);
  };

  return (
    <>
      {open && (
        <section className="chat" role="dialog" aria-label="Ask about Ryan" onKeyDown={(e) => e.key === 'Escape' && onToggle(false)}>
          <div className="chat-header">
            <div>
              <h2>Ask about Ryan</h2>
              <p>{isBackendConfigured ? 'AI assistant · answers can be wrong' : 'AI assistant · preview, not connected yet'}</p>
            </div>
            <button type="button" className="icon-button" aria-label="Close chat" onClick={() => onToggle(false)}>✕</button>
          </div>
          <div className="chat-log" role="log" aria-live="polite" ref={log}>
            {/* Replies are rendered as plain text, never as HTML. */}
            {messages.map((m, i) => <p key={i} className={`bubble ${m.from}`}>{m.text}</p>)}
            {busy && <p className="bubble bot">Thinking…</p>}
          </div>
          <div className="suggestions">
            {SUGGESTIONS.map((s) => <button type="button" key={s} disabled={busy} onClick={() => void ask(s)}>{s}</button>)}
          </div>
          <form className="chat-input" onSubmit={submit}>
            <input aria-label="Your question" placeholder="Type a question" maxLength={500} autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} />
            <button type="submit" className="primary" disabled={busy}>Send</button>
          </form>
        </section>
      )}
      <button type="button" className="chat-launcher" aria-expanded={open} onClick={() => onToggle(!open)}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 4h14v10H9l-4 3v-3H3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        Ask about Ryan
      </button>
    </>
  );
}
