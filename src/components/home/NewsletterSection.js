'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <section
      id="newsletter-section"
      style={{
        backgroundColor: 'var(--color-jet)',
        color: 'var(--color-white)',
        padding: 'var(--space-24) 0',
        textAlign: 'center',
      }}
    >
      <div className="container" style={{ maxWidth: '600px' }}>
        <p className="subheading" style={{ color: 'var(--color-gold)', marginBottom: 'var(--space-4)' }}>
          Stay Connected
        </p>
        <h2 className="heading-3" style={{ color: 'var(--color-white)', marginBottom: 'var(--space-4)' }}>
          Join Our World
        </h2>
        <p style={{ color: 'var(--color-gray-400)', fontSize: 'var(--text-md)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--space-8)' }}>
          Subscribe for exclusive access to new arrivals, special offers, and style inspiration delivered to your inbox.
        </p>

        {submitted ? (
          <div style={{ padding: 'var(--space-6)', border: '1px solid var(--color-gold)', display: 'inline-block' }}>
            <p style={{ fontSize: 'var(--text-md)', fontWeight: 500 }}>
              ✓ Welcome to LUXE THREADS!
            </p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-400)', marginTop: 'var(--space-2)' }}>
              Check your inbox for a special welcome offer.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 0, maxWidth: '480px', margin: '0 auto' }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              id="newsletter-email"
              style={{
                flex: 1,
                padding: 'var(--space-4) var(--space-6)',
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'var(--color-white)',
                fontSize: 'var(--text-base)',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              id="newsletter-submit"
              style={{
                padding: 'var(--space-4) var(--space-8)',
                backgroundColor: 'var(--color-gold)',
                border: '1px solid var(--color-gold)',
                color: 'var(--color-white)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
              }}
            >
              Subscribe <Send size={14} />
            </button>
          </form>
        )}

        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)', marginTop: 'var(--space-4)' }}>
          By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
