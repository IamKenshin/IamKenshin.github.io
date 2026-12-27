import { useEffect, useRef, useState, type FormEvent } from 'react';
import { isBackendConfigured, sendContact, type ContactMessage } from '../api/client';
import { profile } from '../data/resume';

type Errors = Partial<Record<keyof ContactMessage, string>>;
type Status = 'editing' | 'sending' | 'sent' | 'failed' | 'preview';

const EMPTY: ContactMessage = { name: '', email: '', phone: '', message: '', website: '' };

export function validate(v: ContactMessage): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Enter a valid email address.';
  if (v.phone.trim() && v.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a full phone number, or leave it blank.';
  if (!v.message.trim()) errors.message = 'Add a short message.';
  return errors;
}

export function ContactModal({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('editing');

  // showModal gives focus trapping and Escape-to-close for free.
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal?.();
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    if (!isBackendConfigured) return setStatus('preview');
    setStatus('sending');
    try {
      await sendContact(values);
      setValues(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  const field = (key: keyof ContactMessage, label: string, type = 'text', autoComplete = 'off') => {
    const props = {
      id: `contact-${key}`,
      name: key,
      value: values[key],
      'aria-invalid': errors[key] ? true : undefined,
      'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
      onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value })),
    };
    return (
      <div className="field">
        <label htmlFor={props.id}>{label}</label>
        {key === 'message' ? (
          <textarea {...props} rows={4} maxLength={1000} />
        ) : (
          <input {...props} type={type} autoComplete={autoComplete} maxLength={200} />
        )}
        {errors[key] && <p className="error" id={`contact-${key}-error`} role="alert">{errors[key]}</p>}
      </div>
    );
  };

  const emailLink = <a href={`mailto:${profile.email}`}>{profile.email}</a>;

  return (
    <dialog ref={dialog} className="modal" aria-labelledby="contact-title" onClose={onClose}>
      <div className="modal-header">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p>Tell me who you are and how to reach you.</p>
        </div>
        <button type="button" className="icon-button" aria-label="Close form" onClick={onClose}>✕</button>
      </div>

      {status === 'sent' || status === 'preview' ? (
        <p className="notice" role="status">
          {status === 'sent'
            ? 'Thanks, your message was sent.'
            : <>This is a preview, so nothing was sent. For now, email {emailLink}.</>}
        </p>
      ) : (
        <form onSubmit={submit} noValidate>
          {field('name', 'Name', 'text', 'name')}
          {field('email', 'Email', 'email', 'email')}
          {field('phone', 'Phone (optional)', 'tel', 'tel')}
          {field('message', 'Intro or reason for reaching out')}
          <input
            className="trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
            value={values.website} onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
          />
          {status === 'failed' && (
            <p className="error" role="alert">The message didn’t send. Try again, or email {emailLink}.</p>
          )}
          <button type="submit" className="primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      )}
    </dialog>
  );
}
