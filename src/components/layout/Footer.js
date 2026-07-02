'use client';

import Link from 'next/link';
import { Globe, AtSign, MessageCircle } from 'lucide-react';

export default function Footer() {
  const customerLinks = [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns & Exchanges', href: '/returns' },
    { label: 'Size Guide', href: '/faq' },
    { label: 'FAQ', href: '/faq' },
  ];

  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'New Arrivals', href: '/shop/new-arrivals' },
    { label: 'Men\'s Collection', href: '/shop/men' },
    { label: 'Women\'s Collection', href: '/shop/women' },
    { label: 'Sale', href: '/shop/sale' },
  ];

  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div>
            <h3 className="footer__brand-name">LUXE THREADS</h3>
            <p className="footer__brand-desc">
              Premium fashion for the modern individual. We believe in quality, sustainability, and timeless style that transcends seasons.
            </p>
            <div className="footer__social">
              <a href="https://instagram.com" className="footer__social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <AtSign size={18} />
              </a>
              <a href="https://twitter.com" className="footer__social-link" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} />
              </a>
              <a href="https://facebook.com" className="footer__social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="footer__title">Customer Service</h4>
            {customerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="footer__link">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer__title">Quick Links</h4>
            {quickLinks.map((link) => (
              <Link key={link.label} href={link.href} className="footer__link">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="footer__title">Newsletter</h4>
            <p className="footer__newsletter-text">
              Subscribe for exclusive access to new arrivals, special offers, and style inspiration.
            </p>
            <form className="footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                className="footer__newsletter-input"
                placeholder="Your email address"
                id="footer-email"
              />
              <button type="submit" className="footer__newsletter-btn" id="footer-subscribe">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 LUXE THREADS. All rights reserved.
          </p>
          <div className="footer__payment-methods" style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)' }}>
            <span>Visa</span>
            <span>Mastercard</span>
            <span>UPI</span>
            <span>RuPay</span>
            <span>Net Banking</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
