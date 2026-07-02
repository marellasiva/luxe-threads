 'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search, Trash2, Eye } from 'lucide-react';
import { useCustomerStore } from '@/lib/store/customerStore';
import { formatPrice } from '@/data/products';

export default function AdminCustomersPage() {
  const { customers, hydrate, deleteCustomer } = useCustomerStore();
  const [isMounted, setIsMounted] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => { hydrate(); setIsMounted(true); }, [hydrate]);

  const filtered = useMemo(() => {
    if (!query.trim()) return customers;
    const q = query.toLowerCase();
    return customers.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.id.toLowerCase().includes(q));
  }, [customers, query]);

  if (!isMounted) return <div style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Customers</h1>
          <p style={{ color: '#64748b' }}>Manage your customer list, contact details, and purchase history.</p>
        </div>
      </div>

      <div style={{ backgroundColor: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e5e7eb' }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <div style={{ position: 'relative', flex: '1 1 320px' }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search customers by name, email, or ID..." style={{ width: '100%', padding: '9px 12px 9px 36px', border: '1px solid #e2e8f0', borderRadius: 8 }} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#94a3b8' }}>No customers found</div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {filtered.map((c) => (
              <div key={c.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, padding: 14, borderRadius: 10, backgroundColor: '#f8fafc', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 8, backgroundColor: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{c.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{c.name} <span style={{ color: '#94a3b8', fontSize: 12, marginLeft: 8 }}>#{c.id}</span></div>
                      <div style={{ color: '#64748b', fontSize: 13 }}>{c.email} • {c.phone}</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <div style={{ textAlign: 'right', color: '#0f172a', fontWeight: 600 }}>{c.orders} orders</div>
                  <button onClick={() => alert(JSON.stringify(c, null, 2))} title="View" style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid #e2e8f0', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Eye size={16} /></button>
                  <button onClick={() => deleteCustomer(c.id)} title="Delete" style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid #fde2e2', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Trash2 size={16} color="#ef4444" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
