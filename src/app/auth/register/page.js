'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const update = (field, value) => setForm({ ...form, [field]: value });

  const getPasswordStrength = () => {
    const p = form.password;
    if (p.length === 0) return { level: 0, label: '', color: '' };
    if (p.length < 6) return { level: 1, label: 'Weak', color: 'var(--color-error)' };
    if (p.length < 8 || !/[A-Z]/.test(p) || !/[0-9]/.test(p)) return { level: 2, label: 'Medium', color: 'var(--color-warning)' };
    return { level: 3, label: 'Strong', color: 'var(--color-success)' };
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = 'Enter a valid 10-digit number';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Min 6 characters';
    if (!agreed) errs.agreed = 'You must agree to the terms';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({ server: data.error || 'Registration failed' });
        setLoading(false);
        return;
      }

      // Success - redirect to login
      alert('Account created successfully! Please log in.');
      router.push('/auth/login');
    } catch (err) {
      setErrors({ server: err.message || 'An error occurred' });
      setLoading(false);
    }
  };

  const strength = getPasswordStrength();

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-12) var(--space-4)' }} id="register-page">
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
          <h1 className="heading-3" style={{ marginBottom: 'var(--space-2)' }}>Create Account</h1>
          <p style={{ color: 'var(--color-gray-500)', fontSize: 'var(--text-sm)' }}>Join LUXE THREADS for exclusive access</p>
        </div>

        <form onSubmit={handleSubmit}>
          {errors.server && (
            <div style={{ backgroundColor: '#fee2e2', border: '1px solid #fca5a5', color: '#991b1b', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-5)', fontSize: 'var(--text-sm)' }}>
              {errors.server}
            </div>
          )}

          {/* Name */}
          <div className="form-group" style={{ marginBottom: 'var(--space-5)' }}>
            <label htmlFor="reg-name" className="form-label">Full Name</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gray-400)' }} />
              <input id="reg-name" type="text" className={`form-input ${errors.name ? 'form-input-error' : ''}`} placeholder="John Doe" value={form.name} onChange={(e) => update('name', e.target.value)} style={{ paddingLeft: 42 }} />
            </div>
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          {/* Email */}
          <div className="form-group" style={{ marginBottom: 'var(--space-5)' }}>
            <label htmlFor="reg-email" className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gray-400)' }} />
              <input id="reg-email" type="email" className={`form-input ${errors.email ? 'form-input-error' : ''}`} placeholder="you@example.com" value={form.email} onChange={(e) => update('email', e.target.value)} style={{ paddingLeft: 42 }} />
            </div>
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          {/* Phone */}
          <div className="form-group" style={{ marginBottom: 'var(--space-5)' }}>
            <label htmlFor="reg-phone" className="form-label">Phone Number</label>
            <div style={{ position: 'relative' }}>
              <Phone size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gray-400)' }} />
              <input id="reg-phone" type="tel" className={`form-input ${errors.phone ? 'form-input-error' : ''}`} placeholder="98765 43210" value={form.phone} onChange={(e) => update('phone', e.target.value)} style={{ paddingLeft: 42 }} />
            </div>
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>

          {/* Password */}
          <div className="form-group" style={{ marginBottom: 'var(--space-3)' }}>
            <label htmlFor="reg-password" className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gray-400)' }} />
              <input id="reg-password" type={showPassword ? 'text' : 'password'} className={`form-input ${errors.password ? 'form-input-error' : ''}`} placeholder="Min. 6 characters" value={form.password} onChange={(e) => update('password', e.target.value)} style={{ paddingLeft: 42, paddingRight: 42 }} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-gray-400)', padding: 4 }}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>

          {/* Password Strength */}
          {form.password.length > 0 && (
            <div style={{ marginBottom: 'var(--space-5)' }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                {[1, 2, 3].map((i) => (
                  <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: i <= strength.level ? strength.color : 'var(--color-gray-200)', transition: 'background-color 0.3s' }} />
                ))}
              </div>
              <span style={{ fontSize: 'var(--text-xs)', color: strength.color }}>{strength.label}</span>
            </div>
          )}

          {/* Terms */}
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)', marginBottom: 'var(--space-6)', cursor: 'pointer', fontSize: 'var(--text-sm)' }}>
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ accentColor: 'var(--color-jet)', marginTop: 3 }} />
            <span>
              I agree to the{' '}
              <Link href="/terms" style={{ textDecoration: 'underline' }}>Terms & Conditions</Link>{' '}
              and{' '}
              <Link href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>
            </span>
          </label>
          {errors.agreed && <span className="form-error" style={{ display: 'block', marginBottom: 'var(--space-4)', marginTop: '-var(--space-4)' }}>{errors.agreed}</span>}

          <button type="submit" className="btn btn-primary btn-full btn-lg" id="register-submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)', marginTop: 'var(--space-8)' }}>
          Already have an account?{' '}
          <Link href="/auth/login" style={{ color: 'var(--color-jet)', fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
