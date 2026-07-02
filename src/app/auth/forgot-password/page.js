'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-12) var(--space-4)' }} id="forgot-password-page">
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <Link href="/auth/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)', marginBottom: 'var(--space-8)' }}>
          <ArrowLeft size={16} /> Back to Sign In
        </Link>

        {submitted ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', backgroundColor: 'var(--color-success-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-6)' }}>
              <Mail size={24} style={{ color: 'var(--color-success)' }} />
            </div>
            <h1 className="heading-4" style={{ marginBottom: 'var(--space-3)' }}>Check Your Email</h1>
            <p style={{ color: 'var(--color-gray-500)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
              We&apos;ve sent a password reset link to <strong>{email}</strong>. Please check your inbox and follow the instructions.
            </p>
          </div>
        ) : (
          <>
            <h1 className="heading-3" style={{ marginBottom: 'var(--space-2)' }}>Forgot Password?</h1>
            <p style={{ color: 'var(--color-gray-500)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-8)' }}>
              Enter your email address and we&apos;ll send you a reset link.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                <label htmlFor="reset-email" className="form-label">Email Address</label>
                <input id="reset-email" type="email" className="form-input" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-lg" id="reset-submit">
                Send Reset Link
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
