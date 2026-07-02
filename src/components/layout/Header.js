'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, User, Heart, ShoppingBag, Menu } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import MobileMenu from './MobileMenu';
import SearchOverlay from './SearchOverlay';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  const { toggleCart, getTotalItems, hydrate, isHydrated } = useCartStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = isHydrated ? getTotalItems() : 0;

  const handleWishlistClick = (event) => {
    event.preventDefault();
    router.push(isAuthenticated ? '/account/wishlist' : '/auth/login');
  };

  const navLinks = [
    { label: 'New In', href: '/shop/new-arrivals' },
    { label: 'Women', href: '/shop/women' },
    { label: 'Men', href: '/shop/men' },
    { label: 'Sale', href: '/shop/sale' },
  ];

  return (
    <>
      <header className={`header ${isScrolled ? 'header--scrolled' : ''}`} id="site-header">
        <div className="header__inner">
          <button
            className="header__menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            id="menu-toggle"
          >
            <Menu size={24} />
          </button>

          <Link href="/" className="header__logo" id="header-logo">
            LUXE THREADS
          </Link>

          <nav className="header__nav" id="main-nav">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="header__nav-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <button
              className="header__action-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              id="search-toggle"
            >
              <Search size={20} />
            </button>
            <Link href={isAuthenticated ? '/account' : '/auth/login'} className="header__action-btn hide-mobile" aria-label={isAuthenticated ? 'My account' : 'Account'} id="account-link">
              <User size={20} />
            </Link>
            <Link
              href={isAuthenticated ? '/account/wishlist' : '/auth/login'}
              className="header__action-btn hide-mobile"
              aria-label="Wishlist"
              id="wishlist-link"
              onClick={handleWishlistClick}
            >
              <Heart size={20} />
            </Link>
            <button
              className="header__action-btn"
              onClick={toggleCart}
              aria-label="Shopping bag"
              id="cart-toggle"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="header__cart-count">{totalItems}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
