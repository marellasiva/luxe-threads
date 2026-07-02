'use client';

import Link from 'next/link';
import { Package, ChevronRight } from 'lucide-react';

const MOCK_ORDERS = [
  {
    id: 'LT-2026-A8K2M',
    date: '28 Jun 2026',
    items: 3,
    total: 8497,
    status: 'Delivered',
    statusColor: 'var(--color-success)',
    products: ['Premium Linen Blend Shirt', 'Slim Fit Stretch Chinos', 'Classic Crew Neck T-Shirt'],
  },
  {
    id: 'LT-2026-F3P9Q',
    date: '22 Jun 2026',
    items: 1,
    total: 3999,
    status: 'Shipped',
    statusColor: 'var(--color-info)',
    products: ['Flowing Midi Dress'],
  },
  {
    id: 'LT-2026-R7N4X',
    date: '15 Jun 2026',
    items: 2,
    total: 5498,
    status: 'Processing',
    statusColor: 'var(--color-warning)',
    products: ['Structured Wool Blazer', 'Cotton Polo Shirt'],
  },
];

export default function OrdersPage() {
  return (
    <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-20)', maxWidth: '800px' }} id="orders-page">
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
        <Link href="/account" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)' }}>Account</Link>
        <ChevronRight size={14} style={{ color: 'var(--color-gray-400)' }} />
        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>Orders</span>
      </div>
      <h1 className="heading-3" style={{ marginBottom: 'var(--space-10)' }}>My Orders</h1>

      {MOCK_ORDERS.map((order) => (
        <div
          key={order.id}
          style={{
            border: '1px solid var(--color-gray-200)',
            padding: 'var(--space-6)',
            marginBottom: 'var(--space-4)',
            transition: 'box-shadow 0.2s ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            <div>
              <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{order.id}</p>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)' }}>Placed on {order.date}</p>
            </div>
            <span style={{
              fontSize: 'var(--text-xs)', fontWeight: 600, padding: 'var(--space-1) var(--space-3)',
              backgroundColor: `${order.statusColor}15`, color: order.statusColor,
              letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase',
            }}>
              {order.status}
            </span>
          </div>

          <div style={{ marginBottom: 'var(--space-4)' }}>
            {order.products.map((name, i) => (
              <p key={i} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)', padding: 'var(--space-1) 0' }}>
                {name}
              </p>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-gray-100)' }}>
            <p style={{ fontSize: 'var(--text-sm)' }}>
              {order.items} item{order.items > 1 ? 's' : ''} •{' '}
              <strong>₹{order.total.toLocaleString('en-IN')}</strong>
            </p>
            <button className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
              View Details <ChevronRight size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
