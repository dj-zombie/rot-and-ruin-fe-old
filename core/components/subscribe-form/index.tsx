'use client';

// components/SubscribeForm.tsx
import { useState } from 'react';

export default function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    setStatus(data.message || data.error);
    setEmail('');
  };

  return (
    <div className="form-container">
      <h2 className="text-3xl text-center text-red-600">Join the Horde</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="you@ruinmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Subscribe</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}
