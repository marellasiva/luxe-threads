'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

export default function MobileMenu({ isOpen, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me');
        setIsAuthenticated(response.ok);
      } catch {
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  const navLinks = [
    { label: 'New In', href: '/shop/new-arrivals' },
    { label: 'Women', href: '/shop/women' },
    { label: 'Men', href: '/shop/men' },
    { label: 'Accessories', href: '/shop/accessories' },
    { label: 'Sale', href: '/shop/sale' },
  ];

  const secondaryLinks = [
    { label: 'My Account', href: isAuthenticated ? '/account' : '/auth/login' },
    { label: 'My Orders', href: '/account/orders' },
    { label: 'Wishlist', href: isAuthenticated ? '/account/wishlist' : '/auth/login' },
    { label: 'Help & FAQ', href: '/faq' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <div className={`mobile-menu ${isOpen ? 'mobile-menu--open' : ''}`} id="mobile-menu">
      <div className="mobile-menu__backdrop" onClick={onClose} />
      <div className="mobile-menu__panel">
        <div className="mobile-menu__header">
          <Link href="/" className="header__logo" onClick={onClose}>
            LUXE THREADS
          </Link>
          <button className="mobile-menu__close" onClick={onClose} aria-label="Close menu" id="mobile-menu-close">
            <X size={24} />
          </button>
        </div>

        <div className="mobile-menu__body">
          <nav>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="mobile-menu__nav-link"
                onClick={onClose}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div style={{ marginTop: 'var(--space-8)' }}>
            <p className="subheading" style={{ marginBottom: 'var(--space-4)' }}>Account</p>
            {secondaryLinks.map((link, index) => (
              <Link
                key={`${link.href}-${index}`}
                href={link.href}
                className="mobile-menu__nav-link"
                style={{ fontSize: 'var(--text-base)' }}
                onClick={onClose}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mobile-menu__footer">
          <Link href={isAuthenticated ? '/account' : '/auth/login'} className="btn btn-primary btn-full" onClick={onClose} id="mobile-login-btn">
            {isAuthenticated ? 'My Account' : 'Sign In'}
          </Link>
          <p style={{ textAlign: 'center', marginTop: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)' }}>
            Don&apos;t have an account?{' '}
            <Link href="/auth/register" style={{ color: 'var(--color-jet)', fontWeight: 500 }} onClick={onClose}>
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
