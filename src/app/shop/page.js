'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import ProductCard from '@/components/shop/ProductCard';
import { getDiscountedPrice } from '@/data/products';
import { useProductStore } from '@/lib/store/productStore';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

const PRICE_RANGES = [
  { label: 'Under ₹1,000', min: 0, max: 999 },
  { label: '₹1,000 – ₹2,999', min: 1000, max: 2999 },
  { label: '₹3,000 – ₹4,999', min: 3000, max: 4999 },
  { label: '₹5,000+', min: 5000, max: Infinity },
];

const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ShopPage() {
  const { products, hydrate, isHydrated } = useProductStore();

  useEffect(() => { hydrate(); }, [hydrate]);

  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedPriceRange(null);
  };

  const hasActiveFilters = selectedCategories.length > 0 || selectedSizes.length > 0 || selectedPriceRange !== null;

  const filteredAndSorted = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Filter by size
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }

    // Filter by price
    if (selectedPriceRange !== null) {
      const range = PRICE_RANGES[selectedPriceRange];
      result = result.filter((p) => {
        const price = getDiscountedPrice(p);
        return price >= range.min && price <= range.max;
      });
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'price-low':
        result.sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b));
        break;
      case 'price-high':
        result.sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a));
        break;
      default:
        break;
    }

    return result;
  }, [products, sortBy, selectedCategories, selectedSizes, selectedPriceRange]);

  return (
    <div className="page-enter" id="shop-page">
      <div className="container" style={{ paddingTop: 'var(--space-8)', paddingBottom: 'var(--space-16)' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link href="/" className="breadcrumb__link">Home</Link>
          <span className="breadcrumb__separator">/</span>
          <span className="breadcrumb__current">Shop</span>
        </div>

        {/* Page Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)', marginTop: 'var(--space-4)' }}>
          <h1 className="heading-3">All Products</h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)' }}>
            {filteredAndSorted.length} products
          </p>
        </div>

        {/* Toolbar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 'var(--space-6)',
          borderBottom: '1px solid var(--color-gray-200)',
          marginBottom: 'var(--space-8)',
          gap: 'var(--space-4)',
          flexWrap: 'wrap',
        }}>
          <button
            className="btn btn-ghost"
            onClick={() => setShowFilters(!showFilters)}
            style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}
            id="filter-toggle"
          >
            <SlidersHorizontal size={16} />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
            {hasActiveFilters && (
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                backgroundColor: 'var(--color-gold)', display: 'inline-block',
              }} />
            )}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <label htmlFor="sort-select" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)' }}>
              Sort by:
            </label>
            <select
              id="sort-select"
              className="form-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ width: 'auto', minWidth: '180px' }}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-10)' }}>
          {/* Filter Sidebar */}
          {showFilters && (
            <aside style={{ width: '240px', flexShrink: 0 }} className="hide-mobile" id="filter-sidebar">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
                <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, letterSpacing: 'var(--tracking-wider)', textTransform: 'uppercase' }}>
                  Filters
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Category */}
              <div style={{ marginBottom: 'var(--space-8)' }}>
                <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-3)' }}>Category</h4>
                {['all', 'men', 'women', 'accessories'].map((cat) => (
                  <label
                    key={cat}
                    style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) 0', cursor: 'pointer', fontSize: 'var(--text-sm)' }}
                  >
                    <input
                      type="checkbox"
                      checked={cat === 'all' ? selectedCategories.length === 0 : selectedCategories.includes(cat)}
                      onChange={() => {
                        if (cat === 'all') {
                          setSelectedCategories([]);
                        } else {
                          toggleCategory(cat);
                        }
                      }}
                      style={{ accentColor: 'var(--color-jet)' }}
                    />
                    {cat === 'all' ? 'All Products' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </label>
                ))}
              </div>

              {/* Size */}
              <div style={{ marginBottom: 'var(--space-8)' }}>
                <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-3)' }}>Size</h4>
                <div className="size-selector">
                  {SIZE_OPTIONS.map((size) => (
                    <button
                      key={size}
                      className={`size-selector__btn ${selectedSizes.includes(size) ? 'size-selector__btn--active' : ''}`}
                      onClick={() => toggleSize(size)}
                      style={{ minWidth: '38px', height: '38px', fontSize: 'var(--text-xs)' }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div style={{ marginBottom: 'var(--space-8)' }}>
                <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-3)' }}>Price</h4>
                {PRICE_RANGES.map((range, idx) => (
                  <label
                    key={range.label}
                    style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) 0', cursor: 'pointer', fontSize: 'var(--text-sm)' }}
                  >
                    <input
                      type="radio"
                      name="price"
                      checked={selectedPriceRange === idx}
                      onChange={() => setSelectedPriceRange(selectedPriceRange === idx ? null : idx)}
                      style={{ accentColor: 'var(--color-jet)' }}
                    />
                    {range.label}
                  </label>
                ))}
              </div>
            </aside>
          )}

          {/* Product Grid */}
          <div style={{ flex: 1 }}>
            {filteredAndSorted.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-20) 0', color: 'var(--color-gray-500)' }}>
                <p style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-4)' }}>No products found</p>
                <button className="btn btn-secondary" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredAndSorted.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
