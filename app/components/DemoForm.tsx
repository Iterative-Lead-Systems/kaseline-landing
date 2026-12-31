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

// Set in the Vercel project settings. Points at the admin API's demo endpoint.
const DEMO_API_URL = process.env.NEXT_PUBLIC_DEMO_API_URL ?? '';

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
    if (!DEMO_API_URL) return setError('Demo booking is not configured yet. Please email hello@kaseline.com.');

    setError(null);
    setStatus('sending');
    try {
      const res = await fetch(DEMO_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organisation: org.trim(),
          sector: sector || null,
        }),
      });
      if (res.status === 429) {
        setStatus('error');
        return setError('Too many requests from this network. Please try again later.');
      }
      if (!res.ok) {
        setStatus('error');
        return setError('We could not send your request. Please check the details and try again.');
      }
      setStatus('done');
    } catch {
      setStatus('error');
      setError('Network error. Please try again, or email hello@kaseline.com.');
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
