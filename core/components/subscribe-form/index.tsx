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
    <div className="form-container flex flex-col">
      <h2 className="gothic-title my-4 text-center text-3xl text-red-600">Join the Horde</h2>
      <p className="text-gray-400">
        Get exclusive access to new arrivals and limited editions and up to 20% on your first order*
      </p>
      <small className="mt-2 text-sm text-indigo-400">
        *Some items may not be eligible for discounts
      </small>
      <form className="mx-4 mt-8 flex" onSubmit={handleSubmit}>
        <input
          className="flex-1"
          type="email"
          placeholder="you@ruinmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="glowing-btn ml-4" type="submit">
          Subscribe
        </button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}
