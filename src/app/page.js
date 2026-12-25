'use client';

import { useEffect } from 'react';
import Image from '@/components/StoreImage';
import Link from 'next/link';
import TrendingProducts from '@/components/home/TrendingProducts';
import NewsletterSection from '@/components/home/NewsletterSection';
import ProductCard from '@/components/shop/ProductCard';
import { useProductStore } from '@/lib/store/productStore';

export default function HomePage() {
  const { getNewArrivals, hydrate, isHydrated } = useProductStore();

  useEffect(() => { hydrate(); }, [hydrate]);

  const newArrivals = isHydrated ? getNewArrivals() : [];

  const categoryCards = [
    { name: 'Men', href: '/shop/men', image: '/images/category-men.png' },
    { name: 'Women', href: '/shop/women', image: '/images/category-women.png' },
    { name: 'Accessories', href: '/shop/accessories', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80' },
    { name: 'New Arrivals', href: '/shop/new-arrivals', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' },
  ];

  return (
    <div className="page-enter" id="home-page">
      {/* ========== HERO SECTION ========== */}
      <section className="hero" id="hero-section">
        <div className="hero__image">
          <Image
            src="/images/hero-banner.png"
            alt="LUXE THREADS Summer Collection"
            fill
            priority
            style={{ objectFit: 'cover' }}
            sizes="100vw"
          />
        </div>
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="hero__subtitle">Summer Collection 2026</p>
          <h1 className="hero__title">Redefine Your Style</h1>
          <p className="hero__description">
            Discover our curated collection of premium fashion designed for the modern individual. Timeless pieces that speak to your unique sense of style.
          </p>
          <div className="hero__cta">
            <Link href="/shop" className="btn btn-white btn-lg" id="hero-cta">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* ========== CATEGORY CARDS ========== */}
      <section className="section" id="categories-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="subheading" style={{ marginBottom: 'var(--space-2)' }}>Explore</p>
            <h2 className="heading-3">Shop by Category</h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 'var(--space-4)',
          }}>
            {categoryCards.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                style={{
                  position: 'relative',
                  aspectRatio: '3/4',
                  overflow: 'hidden',
                  display: 'block',
                }}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  style={{
                    objectFit: 'cover',
                    transition: 'transform 0.6s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: 'var(--space-8) var(--space-6)',
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.6))',
                }}>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'var(--text-xl)',
                    fontWeight: 600,
                    color: '#fff',
                    letterSpacing: 'var(--tracking-wide)',
                  }}>
                    {cat.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <style jsx>{`
          @media (min-width: 1024px) {
            div[style*="grid-template-columns"] {
              grid-template-columns: repeat(4, 1fr) !important;
            }
          }
        `}</style>
      </section>

      {/* ========== TRENDING PRODUCTS ========== */}
      <TrendingProducts />

      {/* ========== SPLIT FEATURE BANNER ========== */}
      <section id="feature-section" style={{ display: 'grid', gridTemplateColumns: '1fr', minHeight: '500px' }}>
        <style jsx>{`
          @media (min-width: 768px) {
            section#feature-section {
              grid-template-columns: 1fr 1fr !important;
            }
          }
        `}</style>

        <div style={{ position: 'relative', minHeight: '400px' }}>
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
            alt="Summer Collection"
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 'var(--space-12) var(--space-10)',
          backgroundColor: 'var(--color-linen)',
        }}>
          <p className="subheading" style={{ color: 'var(--color-gold)', marginBottom: 'var(--space-4)' }}>
            The Summer Edit
          </p>
          <h2 className="heading-2" style={{ marginBottom: 'var(--space-4)' }}>
            Linen & Light Layers
          </h2>
          <p style={{
            fontSize: 'var(--text-md)',
            color: 'var(--color-gray-600)',
            lineHeight: 'var(--leading-relaxed)',
            marginBottom: 'var(--space-8)',
            maxWidth: '400px',
          }}>
            Embrace the warmth with our collection of breathable linens, soft cottons, and effortlessly elegant pieces designed for sun-soaked days.
          </p>
          <div>
            <Link href="/shop" className="btn btn-primary" id="feature-cta">
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* ========== NEW ARRIVALS ========== */}
      <section className="section" id="new-arrivals-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="subheading" style={{ marginBottom: 'var(--space-2)' }}>Just Landed</p>
            <h2 className="heading-3">New Arrivals</h2>
          </div>
          <div className="product-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }}>
            <Link href="/shop/new-arrivals" className="btn btn-secondary">
              Shop All New Arrivals
            </Link>
          </div>
        </div>
      </section>

      {/* ========== BRAND STORY ========== */}
      <section
        id="brand-story"
        style={{
          backgroundColor: 'var(--color-cream)',
          padding: 'var(--space-24) var(--space-6)',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{
            width: '40px',
            height: '2px',
            backgroundColor: 'var(--color-gold)',
            margin: '0 auto var(--space-8)',
          }} />
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'var(--text-2xl)',
            fontStyle: 'italic',
            lineHeight: 'var(--leading-relaxed)',
            color: 'var(--color-charcoal)',
            marginBottom: 'var(--space-8)',
          }}>
            &ldquo;We believe in fashion that respects both people and planet. Every piece is crafted with intention, designed to last beyond seasons.&rdquo;
          </p>
          <div style={{
            width: '40px',
            height: '2px',
            backgroundColor: 'var(--color-gold)',
            margin: '0 auto var(--space-6)',
          }} />
          <Link
            href="/about"
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              letterSpacing: 'var(--tracking-wider)',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              textDecoration: 'none',
              borderBottom: '1px solid var(--color-gold)',
              paddingBottom: 'var(--space-1)',
            }}
          >
            Learn Our Story
          </Link>
        </div>
      </section>

      {/* ========== NEWSLETTER ========== */}
      <NewsletterSection />
    </div>
  );
}
