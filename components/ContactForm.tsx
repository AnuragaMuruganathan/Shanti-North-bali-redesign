'use client';

import { FormEvent, useState } from 'react';

export function ContactForm() {
  const [status, setStatus] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      'Hello Shanti, I would like to plan a stay.',
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Telephone: ${data.get('telephone')}`,
      `Question: ${data.get('message')}`,
    ].join('\n');
    const url = `https://wa.me/628123824800?text=${encodeURIComponent(message)}`;
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
    if (!newWindow) window.location.href = url;
    setStatus('Your enquiry is ready in WhatsApp.');
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h3>Tell us what you need</h3>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" autoComplete="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email address</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        <label className="form-wide">
          <span>Telephone</span>
          <input name="telephone" type="tel" autoComplete="tel" placeholder="Your phone number" required />
        </label>
        <label className="form-wide">
          <span>Comments or questions</span>
          <textarea name="message" placeholder="Dates, room preference or anything else" rows={2} required />
        </label>
      </div>
      <div className="form-submit">
        <button className="button button-dark" type="submit">Send via WhatsApp</button>
        <p>Your enquiry opens in WhatsApp. No details are stored here.</p>
      </div>
      <p className="sr-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
