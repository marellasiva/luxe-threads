'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    { icon: MapPin, title: 'Visit Us', lines: ['123 Fashion Street', 'Bandra West, Mumbai', 'Maharashtra 400050'] },
    { icon: Phone, title: 'Call Us', lines: ['+91 22 4000 5000', '+91 98765 43210'] },
    { icon: Mail, title: 'Email Us', lines: ['hello@luxethreads.in', 'support@luxethreads.in'] },
    { icon: Clock, title: 'Working Hours', lines: ['Mon – Sat: 10AM – 8PM', 'Sunday: 11AM – 6PM'] },
  ];

  return (
    <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-20)', maxWidth: '1000px' }} id="contact-page">
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
        <p className="subheading" style={{ marginBottom: 'var(--space-2)' }}>Get In Touch</p>
        <h1 className="heading-2">Contact Us</h1>
        <p style={{ color: 'var(--color-gray-500)', marginTop: 'var(--space-2)' }}>We&apos;d love to hear from you</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-12)' }}>
        <style jsx>{`
          @media (min-width: 768px) {
            div[data-layout="contact"] { grid-template-columns: 1fr 1fr !important; }
          }
        `}</style>
        <div data-layout="contact" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-12)' }}>
          {/* Form */}
          <div>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-12)', backgroundColor: 'var(--color-success-light)', border: '1px solid var(--color-success)' }}>
                <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--color-success)', marginBottom: 'var(--space-2)' }}>Message Sent!</p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)' }}>We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ marginBottom: 'var(--space-5)' }}>
                  <label htmlFor="contact-name" className="form-label">Your Name *</label>
                  <input id="contact-name" className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
                </div>
                <div className="form-group" style={{ marginBottom: 'var(--space-5)' }}>
                  <label htmlFor="contact-email" className="form-label">Email Address *</label>
                  <input id="contact-email" type="email" className="form-input" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </div>
                <div className="form-group" style={{ marginBottom: 'var(--space-5)' }}>
                  <label htmlFor="contact-subject" className="form-label">Subject</label>
                  <select id="contact-subject" className="form-select" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                    <option value="">Select a subject</option>
                    <option value="order">Order Inquiry</option>
                    <option value="product">Product Question</option>
                    <option value="return">Returns & Exchanges</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
                  <label htmlFor="contact-message" className="form-label">Message *</label>
                  <textarea
                    id="contact-message"
                    className="form-input"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    style={{ resize: 'vertical' }}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg btn-full" id="contact-submit">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div>
            {contactInfo.map(({ icon: Icon, title, lines }) => (
              <div key={title} style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  backgroundColor: 'var(--color-linen)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Icon size={18} style={{ color: 'var(--color-gold)' }} />
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>{title}</h3>
                  {lines.map((line, i) => (
                    <p key={i} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)', lineHeight: 'var(--leading-relaxed)' }}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
