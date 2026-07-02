'use client';

import { useEffect } from 'react';
import ProductCard from '@/components/shop/ProductCard';
import { useProductStore } from '@/lib/store/productStore';
import Link from 'next/link';

export default function TrendingProducts() {
  const { getTrendingProducts, hydrate, isHydrated } = useProductStore();

  useEffect(() => { hydrate(); }, [hydrate]);

  if (!isHydrated) return null;

  const trending = getTrendingProducts();

  return (
    <section className="section" id="trending-section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-10)' }}>
          <div>
            <p className="subheading" style={{ marginBottom: 'var(--space-2)' }}>Curated For You</p>
            <h2 className="heading-3">Trending Now</h2>
          </div>
          <Link href="/shop" className="btn btn-secondary btn-sm hide-mobile">
            View All
          </Link>
        </div>
        <div className="product-grid">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }} className="hide-desktop">
          <Link href="/shop" className="btn btn-secondary">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
