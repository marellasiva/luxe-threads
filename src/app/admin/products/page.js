'use client';

import Image from '@/components/StoreImage';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Plus, Search, Pencil, Trash2, Filter, ChevronDown, AlertTriangle } from 'lucide-react';
import { useProductStore } from '@/lib/store/productStore';
import { formatPrice, getDiscountedPrice } from '@/data/products';

export default function AdminProductsPage() {
  const { products, hydrate, isHydrated, deleteProduct } = useProductStore();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { hydrate(); }, [hydrate]);

  const filtered = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter((p) => p.category === categoryFilter);
    }

    // Sort
    switch (sortBy) {
      case 'name-az':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-za':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-low':
        result.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-high':
        result.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'newest':
      default:
        break;
    }

    return result;
  }, [products, search, categoryFilter, sortBy]);

  const handleDelete = (id) => {
    deleteProduct(id);
    setDeleteConfirm(null);
  };

  if (!isHydrated) {
    return <div style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>Loading...</div>;
  }

  return (
    <div id="admin-products">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>Products</h1>
          <p style={{ fontSize: 14, color: '#64748b' }}>{products.length} total products</p>
        </div>
        <Link
          href="/admin/products/new"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '10px 20px', backgroundColor: '#6366f1', color: '#fff',
            borderRadius: 8, fontSize: 14, fontWeight: 600,
            textDecoration: 'none', boxShadow: '0 1px 3px rgba(99,102,241,0.3)',
          }}
        >
          <Plus size={18} /> Add Product
        </Link>
      </div>

      {/* Toolbar */}
      <div style={{
        display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap',
        padding: '16px 20px', backgroundColor: '#fff',
        borderRadius: 12, border: '1px solid #f1f5f9',
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 280px' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name or ID..."
            id="admin-search"
            style={{
              width: '100%', padding: '9px 12px 9px 36px',
              border: '1px solid #e2e8f0', borderRadius: 8,
              fontSize: 14, outline: 'none', backgroundColor: '#f8fafc',
            }}
          />
        </div>

        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          id="admin-category-filter"
          style={{
            padding: '9px 16px', border: '1px solid #e2e8f0',
            borderRadius: 8, fontSize: 14, outline: 'none',
            backgroundColor: '#f8fafc', cursor: 'pointer', minWidth: 140,
          }}
        >
          <option value="all">All Categories</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          id="admin-sort"
          style={{
            padding: '9px 16px', border: '1px solid #e2e8f0',
            borderRadius: 8, fontSize: 14, outline: 'none',
            backgroundColor: '#f8fafc', cursor: 'pointer', minWidth: 160,
          }}
        >
          <option value="newest">Newest First</option>
          <option value="name-az">Name A–Z</option>
          <option value="name-za">Name Z–A</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Product Table */}
      <div style={{
        backgroundColor: '#fff', borderRadius: 12,
        border: '1px solid #f1f5f9', overflow: 'hidden',
      }}>
        {/* Table Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '48px 1fr 100px 100px 100px 80px 100px',
          gap: 12, padding: '14px 24px',
          backgroundColor: '#f8fafc', borderBottom: '1px solid #f1f5f9',
          fontSize: 12, fontWeight: 600, color: '#64748b',
          textTransform: 'uppercase', letterSpacing: '0.05em',
        }}>
          <span></span>
          <span>Product</span>
          <span>Category</span>
          <span>Price</span>
          <span>Status</span>
          <span>Stock</span>
          <span style={{ textAlign: 'right' }}>Actions</span>
        </div>

        {/* Table Body */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8' }}>
            <p style={{ fontSize: 15, marginBottom: 8 }}>No products found</p>
            <p style={{ fontSize: 13 }}>Try adjusting your search or filters</p>
          </div>
        ) : (
          filtered.map((product) => (
            <div
              key={product.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '48px 1fr 100px 100px 100px 80px 100px',
                gap: 12, padding: '12px 24px',
                borderBottom: '1px solid #f8fafc',
                alignItems: 'center',
                fontSize: 14,
                transition: 'background-color 0.1s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fafbfc'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              {/* Image */}
              <div style={{
                width: 44, height: 44, borderRadius: 8,
                overflow: 'hidden', backgroundColor: '#f1f5f9',
              }}>
                <Image width={48} height={48} src={product.images[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              {/* Name */}
              <div>
                <p style={{ fontWeight: 500, color: '#0f172a', marginBottom: 2 }}>{product.name}</p>
                <p style={{ fontSize: 12, color: '#94a3b8' }}>ID: {product.id}</p>
              </div>

              {/* Category */}
              <span style={{
                fontSize: 12, fontWeight: 500, textTransform: 'capitalize',
                padding: '3px 10px', borderRadius: 20,
                backgroundColor: product.category === 'men' ? '#dbeafe' : '#fce7f3',
                color: product.category === 'men' ? '#2563eb' : '#db2777',
                display: 'inline-block', width: 'fit-content',
              }}>
                {product.category}
              </span>

              {/* Price */}
              <div>
                <p style={{ fontWeight: 600, color: '#0f172a' }}>{formatPrice(getDiscountedPrice(product))}</p>
                {product.discountPercent > 0 && (
                  <p style={{ fontSize: 11, color: '#94a3b8', textDecoration: 'line-through' }}>
                    {formatPrice(product.basePrice)}
                  </p>
                )}
              </div>

              {/* Status */}
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {product.isNew && (
                  <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 4, backgroundColor: '#dcfce7', color: '#16a34a' }}>NEW</span>
                )}
                {product.discountPercent > 0 && (
                  <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 4, backgroundColor: '#fef3c7', color: '#d97706' }}>-{product.discountPercent}%</span>
                )}
                {product.isBestseller && (
                  <span style={{ fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 4, backgroundColor: '#ede9fe', color: '#7c3aed' }}>BEST</span>
                )}
              </div>

              {/* Stock */}
              <span style={{ fontSize: 13, color: '#10b981', fontWeight: 500 }}>In Stock</span>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  style={{
                    width: 32, height: 32, borderRadius: 6,
                    border: '1px solid #e2e8f0', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    color: '#64748b', backgroundColor: '#fff',
                    cursor: 'pointer', textDecoration: 'none',
                  }}
                  title="Edit"
                >
                  <Pencil size={14} />
                </Link>
                <button
                  onClick={() => setDeleteConfirm(product.id)}
                  style={{
                    width: 32, height: 32, borderRadius: 6,
                    border: '1px solid #fecaca', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    color: '#ef4444', backgroundColor: '#fff',
                    cursor: 'pointer',
                  }}
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Results Count */}
      <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 12, textAlign: 'right' }}>
        Showing {filtered.length} of {products.length} products
      </p>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
        }}>
          <div style={{
            backgroundColor: '#fff', borderRadius: 16, padding: 32,
            maxWidth: 400, width: '90%', textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              backgroundColor: '#fef2f2', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
            }}>
              <AlertTriangle size={28} style={{ color: '#ef4444' }} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: '#0f172a' }}>Delete Product?</h3>
            <p style={{ fontSize: 14, color: '#64748b', marginBottom: 24 }}>
              This action cannot be undone. The product will be permanently removed from your store.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                onClick={() => setDeleteConfirm(null)}
                style={{
                  padding: '10px 24px', backgroundColor: '#f1f5f9',
                  border: 'none', borderRadius: 8, fontSize: 14,
                  fontWeight: 500, cursor: 'pointer', color: '#475569',
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                style={{
                  padding: '10px 24px', backgroundColor: '#ef4444',
                  border: 'none', borderRadius: 8, fontSize: 14,
                  fontWeight: 600, cursor: 'pointer', color: '#fff',
                }}
                id="confirm-delete"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
