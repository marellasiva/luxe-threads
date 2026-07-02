'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { User, Package, Heart, MapPin, Settings, ChevronRight } from 'lucide-react';

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await fetch('/api/auth/me');
        if (!response.ok) {
          router.push('/auth/login');
          return;
        }

        const data = await response.json();
        setUser(data.user);
      } catch (err) {
        setError('Unable to load profile. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [router]);

  const stats = useMemo(
    () => [
      { num: '5', label: 'Total Orders' },
      { num: '3', label: 'Wishlist Items' },
      { num: '2', label: 'Saved Addresses' },
    ],
    []
  );

  const menuItems = useMemo(
    () => [
      { icon: Package, label: 'My Orders', href: '/account/orders', desc: 'Track, return or buy again' },
      { icon: Heart, label: 'Wishlist', href: '/account/wishlist', desc: 'Your saved items' },
      { icon: MapPin, label: 'Addresses', href: '/account', desc: 'Manage delivery addresses' },
      { icon: Settings, label: 'Settings', href: '/account', desc: 'Password, notifications' },
    ],
    []
  );

  const handleLogout = async () => {
    await fetch('/api/auth/me', { method: 'POST' });
    router.push('/auth/login');
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-20)', maxWidth: '900px' }}>
        <h1 className="heading-3" style={{ marginBottom: 'var(--space-10)' }}>My Account</h1>
        <p style={{ color: 'var(--color-gray-500)' }}>Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-20)', maxWidth: '900px' }} id="account-page">
      <h1 className="heading-3" style={{ marginBottom: 'var(--space-10)' }}>My Account</h1>

      {error && (
        <div style={{ marginBottom: 'var(--space-8)', color: 'var(--color-error)' }}>{error}</div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: 'var(--space-6)',
        marginBottom: 'var(--space-10)',
      }}>
        <section style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-6)',
          padding: 'var(--space-8)',
          backgroundColor: 'var(--color-gray-50)',
          borderRadius: '24px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.04)',
        }}>
          <div style={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            backgroundColor: 'var(--color-linen)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <User size={36} style={{ color: 'var(--color-gold)' }} />
          </div>

          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)' }}>
              Loyalty Member
            </p>
            <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>{user?.name}</h2>
            <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-gray-600)', marginBottom: 'var(--space-2)' }}>{user?.email}</p>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)', marginBottom: 'var(--space-1)' }}>{user?.phone}</p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gold)', marginTop: 'var(--space-2)', fontWeight: 500 }}>
              Member since {new Date(user?._id?.getTimestamp?.()?.toISOString?.() || user?.createdAt || Date.now()).toLocaleString('default', { month: 'long', year: 'numeric' })}
            </p>
          </div>

          <button className="btn btn-secondary btn-sm hide-mobile" onClick={() => router.push('/account')}>Edit Profile</button>
        </section>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--space-4)' }}>
          {stats.map((stat) => (
            <div key={stat.label} style={{
              padding: 'var(--space-6)',
              backgroundColor: 'white',
              borderRadius: '20px',
              boxShadow: '0 14px 40px rgba(0, 0, 0, 0.05)',
              textAlign: 'center',
            }}>
              <p style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>{stat.num}</p>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)' }}>{stat.label}</p>
            </div>
          ))}
        </section>
      </div>

      <div style={{
        borderRadius: '24px',
        overflow: 'hidden',
        backgroundColor: 'white',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.05)',
      }}>
        {menuItems.map(({ icon: Icon, label, href, desc }, index) => (
          <Link
            key={label}
            href={href}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-4)',
              padding: 'var(--space-5) var(--space-6)',
              borderBottom: index !== menuItems.length - 1 ? '1px solid var(--color-gray-100)' : 'none',
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <Icon size={20} style={{ color: 'var(--color-gray-500)', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-1)' }}>{label}</p>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-400)' }}>{desc}</p>
            </div>
            <ChevronRight size={18} style={{ color: 'var(--color-gray-400)' }} />
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 'var(--space-10)', display: 'flex', justifyContent: 'center' }}>
        <button className="btn btn-ghost" style={{ color: 'var(--color-error)', minWidth: 160 }} onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}
