'use client';

import { FormEvent, useState } from 'react';

const SECTORS = [
  'Government agency',
  'Bank',
  'Fintech',
  'Telco / utility',
  'Hospital / HMO',
  'Insurance / pension',
  'Multi-site enterprise',
  'Other',
];

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function DemoForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [sector, setSector] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your full name.');
    if (!EMAIL_RE.test(email.trim())) return setError('Please enter a valid work email.');
    if (!org.trim()) return setError('Please enter your organisation.');

    setError(null);
    setStatus('sending');
    try {
      // Lead capture endpoint is wired in a later step; until then the
      // submission is accepted locally so the page can be reviewed.
      await new Promise((resolve) => setTimeout(resolve, 300));
      setStatus('done');
    } catch {
      setStatus('error');
      setError('Something went wrong. Please try again.');
    }
  }

  if (status === 'done') {
    return (
      <div className="cf-success" style={{ display: 'block' }}>
        <div className="tk">&#10003;</div>
        <h3>You&apos;re booked in.</h3>
        <p>We&apos;ll send a calendar invite within one business day.</p>
      </div>
    );
  }

  return (
    <form id="form-a" onSubmit={onSubmit} noValidate>
      <div className="cf-h">Book your demo &darr;</div>
      <div className="cf-field">
        <input
          id="a-name"
          type="text"
          placeholder="Full name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="cf-field">
        <input
          id="a-email"
          type="email"
          placeholder="Work email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="cf-field">
        <input
          id="a-org"
          type="text"
          placeholder="Organisation"
          value={org}
          onChange={(e) => setOrg(e.target.value)}
        />
      </div>
      <div className="cf-field">
        <select id="a-sector" value={sector} onChange={(e) => setSector(e.target.value)}>
          <option value="" disabled>
            Organisation type&hellip;
          </option>
          {SECTORS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      {error && <div className="cf-note" style={{ color: '#E9B872' }}>{error}</div>}
      <button className="cf-btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Book my 20-min demo \u2192'}
      </button>
      <div className="cf-note">We reply within one business day · kaseline.com</div>
    </form>
  );
}
