'use client';

import Image from '@/components/StoreImage';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  Package, TrendingUp, Tag, ShoppingCart,
  ArrowUpRight, ArrowDownRight, Plus, Eye
} from 'lucide-react';
import { useProductStore } from '@/lib/store/productStore';
import { formatPrice } from '@/data/products';

export default function AdminDashboard() {
  const { hydrate, isHydrated, getStats, products } = useProductStore();

  useEffect(() => { hydrate(); }, [hydrate]);

  if (!isHydrated) {
    return <div style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>Loading...</div>;
  }

  const stats = getStats();

  const statCards = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: '#6366f1', bg: '#eef2ff', change: '+3 this week', up: true },
    { label: 'Avg. Price', value: formatPrice(stats.avgPrice), icon: TrendingUp, color: '#10b981', bg: '#ecfdf5', change: '₹2,847', up: true },
    { label: 'On Sale', value: stats.onSale, icon: Tag, color: '#f59e0b', bg: '#fffbeb', change: `${stats.onSale} items`, up: false },
    { label: 'New Arrivals', value: stats.newArrivals, icon: ShoppingCart, color: '#ec4899', bg: '#fdf2f8', change: 'This month', up: true },
  ];

  const recentProducts = products.slice(0, 5);

  const MOCK_ORDERS = [
    { id: 'LT-A8K2M', customer: 'Priya Sharma', amount: 8497, status: 'Delivered', color: '#10b981' },
    { id: 'LT-F3P9Q', customer: 'Rahul Patel', amount: 3999, status: 'Shipped', color: '#3b82f6' },
    { id: 'LT-R7N4X', customer: 'Ananya Gupta', amount: 5498, status: 'Processing', color: '#f59e0b' },
    { id: 'LT-K2M8W', customer: 'Vikram Singh', amount: 2999, status: 'Pending', color: '#94a3b8' },
  ];

  return (
    <div id="admin-dashboard">
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>Dashboard</h1>
          <p style={{ fontSize: 14, color: '#64748b' }}>Welcome back! Here&apos;s what&apos;s happening with your store.</p>
        </div>
        <Link
          href="/admin/products/new"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '10px 20px', backgroundColor: '#6366f1', color: '#fff',
            borderRadius: 8, fontSize: 14, fontWeight: 600,
            textDecoration: 'none', border: 'none', cursor: 'pointer',
            boxShadow: '0 1px 3px rgba(99,102,241,0.3)',
          }}
        >
          <Plus size={18} /> Add Product
        </Link>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 32 }}>
        {statCards.map(({ label, value, icon: Icon, color, bg, change, up }) => (
          <div
            key={label}
            style={{
              backgroundColor: '#fff', borderRadius: 12, padding: 24,
              border: '1px solid #f1f5f9',
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                backgroundColor: bg, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={22} style={{ color }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: up ? '#10b981' : '#64748b' }}>
                {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {change}
              </div>
            </div>
            <p style={{ fontSize: 28, fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>{value}</p>
            <p style={{ fontSize: 13, color: '#94a3b8' }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Recent Products */}
        <div style={{
          backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '20px 24px', borderBottom: '1px solid #f1f5f9',
          }}>
            <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a' }}>Recent Products</h2>
            <Link href="/admin/products" style={{ fontSize: 13, color: '#6366f1', textDecoration: 'none', fontWeight: 500 }}>
              View All →
            </Link>
          </div>
          <div>
            {recentProducts.map((product) => (
              <div
                key={product.id}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 24px', borderBottom: '1px solid #f8fafc',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 8,
                    backgroundColor: '#f1f5f9', overflow: 'hidden', flexShrink: 0,
                  }}>
                    <Image width={48} height={48} src={product.images[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#0f172a' }}>{product.name}</p>
                    <p style={{ fontSize: 12, color: '#94a3b8', textTransform: 'capitalize' }}>{product.category}</p>
                  </div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>
                  {formatPrice(product.basePrice)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div style={{
          backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '20px 24px', borderBottom: '1px solid #f1f5f9',
          }}>
            <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a' }}>Recent Orders</h2>
            <span style={{ fontSize: 13, color: '#94a3b8' }}>Demo Data</span>
          </div>
          <div>
            {MOCK_ORDERS.map((order) => (
              <div
                key={order.id}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 24px', borderBottom: '1px solid #f8fafc',
                }}
              >
                <div>
                  <p style={{ fontSize: 13, fontWeight: 500, color: '#0f172a' }}>{order.customer}</p>
                  <p style={{ fontSize: 12, color: '#94a3b8' }}>#{order.id}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span style={{
                    fontSize: 11, fontWeight: 600, padding: '3px 10px',
                    borderRadius: 20, backgroundColor: `${order.color}15`,
                    color: order.color, textTransform: 'uppercase', letterSpacing: '0.05em',
                  }}>
                    {order.status}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#0f172a', minWidth: 60, textAlign: 'right' }}>
                    {formatPrice(order.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16,
      }}>
        {[
          { label: 'Add New Product', href: '/admin/products/new', icon: Plus, color: '#6366f1' },
          { label: 'View All Products', href: '/admin/products', icon: Package, color: '#10b981' },
          { label: 'Visit Storefront', href: '/', icon: Eye, color: '#f59e0b' },
        ].map(({ label, href, icon: Icon, color }) => (
          <Link
            key={label}
            href={href}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '16px 20px', backgroundColor: '#fff',
              border: '1px solid #f1f5f9', borderRadius: 10,
              textDecoration: 'none', fontSize: 14, fontWeight: 500,
              color: '#0f172a', boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
              transition: 'box-shadow 0.15s ease',
            }}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              backgroundColor: `${color}12`, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={18} style={{ color }} />
            </div>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
