'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import ProductCard from '@/components/shop/ProductCard';
import { products, getDiscountedPrice } from '@/data/products';

const CATEGORY_META = {
  all: { title: 'All Products', description: 'Explore our complete collection of premium fashion' },
  men: { title: 'Men\'s Collection', description: 'Refined essentials for the modern man' },
  women: { title: 'Women\'s Collection', description: 'Elegant designs for every occasion' },
  accessories: { title: 'Accessories', description: 'Finishing touches that complete every look' },
  'new-arrivals': { title: 'New Arrivals', description: 'The latest additions to our collection' },
  sale: { title: 'Sale', description: 'Don\'t miss out on these incredible deals' },
};

export default function CategoryPage() {
  const params = useParams();
  const category = params.category;
  const meta = CATEGORY_META[category] || { title: category, description: '' };

  const filtered = useMemo(() => {
    switch (category) {
      case 'new-arrivals':
        return products.filter((p) => p.isNew);
      case 'sale':
        return products.filter((p) => p.discountPercent > 0);
      case 'men':
      case 'women':
        return products.filter((p) => p.category === category);
      case 'accessories':
        return products.filter((p) => p.category === 'women' && p.subcategory === 'accessories');
      case 'all':
      default:
        return products;
    }
  }, [category]);

  return (
    <div className="page-enter" id={`category-${category}`}>
      <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link href="/" className="breadcrumb__link">Home</Link>
          <span className="breadcrumb__separator">/</span>
          <Link href="/shop" className="breadcrumb__link">Shop</Link>
          <span className="breadcrumb__separator">/</span>
          <span className="breadcrumb__current">{meta.title}</span>
        </div>

        {/* Page Header */}
        <div style={{ textAlign: 'center', padding: 'var(--space-12) 0 var(--space-10)' }}>
          <h1 className="heading-2">{meta.title}</h1>
          <p style={{ fontSize: 'var(--text-md)', color: 'var(--color-gray-500)', marginTop: 'var(--space-2)' }}>
            {meta.description}
          </p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-400)', marginTop: 'var(--space-4)' }}>
            {filtered.length} product{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-20) 0', color: 'var(--color-gray-500)' }}>
            <p style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-4)' }}>
              No products in this category yet.
            </p>
            <Link href="/shop" className="btn btn-secondary">
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
