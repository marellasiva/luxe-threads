'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { useCouponStore } from '@/lib/store/couponStore';

export default function AdminCouponsPage() {
  const { coupons, hydrate, addCoupon, updateCoupon, deleteCoupon } = useCouponStore();
  const [isMounted, setIsMounted] = useState(false);
  const [editCoupon, setEditCoupon] = useState(null);
  const [form, setForm] = useState({ code: '', type: 'percent', value: 10, minOrder: 999, active: true, description: '' });

  useEffect(() => {
    hydrate();
    setIsMounted(true);
  }, [hydrate]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalized = {
      ...form,
      code: form.code.trim().toUpperCase(),
      value: Number(form.value),
      minOrder: Number(form.minOrder),
    };

    if (!normalized.code || normalized.value <= 0) return;

    if (editCoupon) {
      updateCoupon(editCoupon.id, normalized);
      setEditCoupon(null);
    } else {
      addCoupon(normalized);
    }

    setForm({ code: '', type: 'percent', value: 10, minOrder: 999, active: true, description: '' });
  };

  const startEdit = (coupon) => {
    setEditCoupon(coupon);
    setForm({
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      minOrder: coupon.minOrder,
      active: coupon.active,
      description: coupon.description,
    });
  };

  if (!isMounted) {
    return <div style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>Loading coupons...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Coupons</h1>
          <p style={{ color: '#64748b' }}>Create and manage discount codes for your store.</p>
        </div>
        <button
          onClick={() => {
            setEditCoupon(null);
            setForm({ code: '', type: 'percent', value: 10, minOrder: 999, active: true, description: '' });
          }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '10px 18px', backgroundColor: '#6366f1', color: '#fff', borderRadius: 10,
            border: 'none', cursor: 'pointer', fontWeight: 600,
          }}
        >
          <Plus size={18} /> New Coupon
        </button>
      </div>

      <div style={{ display: 'grid', gap: 24, marginBottom: 24 }}>
        <form onSubmit={handleSubmit} style={{ backgroundColor: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>{editCoupon ? 'Edit Coupon' : 'Create Coupon'}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <label style={{ display: 'grid', gap: 8 }}>
              Code
              <input
                value={form.code}
                onChange={(e) => handleChange('code', e.target.value)}
                placeholder="Example: LUXE10"
                style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #e5e7eb' }}
                required
              />
            </label>
            <label style={{ display: 'grid', gap: 8 }}>
              Type
              <select
                value={form.type}
                onChange={(e) => handleChange('type', e.target.value)}
                style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #e5e7eb' }}
              >
                <option value="percent">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </label>
            <label style={{ display: 'grid', gap: 8 }}>
              Value
              <input
                type="number"
                value={form.value}
                onChange={(e) => handleChange('value', e.target.value)}
                placeholder="10"
                style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #e5e7eb' }}
                required
              />
            </label>
            <label style={{ display: 'grid', gap: 8 }}>
              Min Order Value
              <input
                type="number"
                value={form.minOrder}
                onChange={(e) => handleChange('minOrder', e.target.value)}
                placeholder="999"
                style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #e5e7eb' }}
                required
              />
            </label>
            <label style={{ display: 'grid', gap: 8, gridColumn: '1 / -1' }}>
              Description
              <textarea
                value={form.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Describe the coupon benefits"
                style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #e5e7eb', minHeight: 96 }}
              />
            </label>
            <label style={{ display: 'grid', gap: 8 }}>
              Active
              <select
                value={form.active ? 'true' : 'false'}
                onChange={(e) => handleChange('active', e.target.value === 'true')}
                style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #e5e7eb' }}
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </label>
          </div>
          <button
            type="submit"
            style={{
              marginTop: 18,
              padding: '12px 20px',
              backgroundColor: '#10b981',
              color: '#fff',
              border: 'none',
              borderRadius: 10,
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            {editCoupon ? 'Save Changes' : 'Create Coupon'}
          </button>
        </form>

        <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: 24, border: '1px solid #e5e7eb' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 600 }}>Existing Coupons</h2>
            <span style={{ color: '#64748b' }}>{coupons.length} coupons</span>
          </div>
          {coupons.length === 0 ? (
            <p style={{ color: '#64748b' }}>No coupons created yet.</p>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              {coupons.map((coupon) => (
                <div key={coupon.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, padding: 16, borderRadius: 14, backgroundColor: '#f8fafc', alignItems: 'center' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.04em' }}>{coupon.code}</span>
                      <span style={{ fontSize: 12, padding: '3px 8px', backgroundColor: coupon.active ? '#dcfce7' : '#f8d7da', color: coupon.active ? '#166534' : '#842029', borderRadius: 999 }}>
                        {coupon.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>{coupon.description || 'No description provided.'}</p>
                    <p style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
                      {coupon.type === 'percent' ? `${coupon.value}% off` : `₹${coupon.value} off`} • Min order ₹{coupon.minOrder}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() => startEdit(coupon)}
                      style={{
                        width: 36, height: 36, borderRadius: 10,
                        border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => deleteCoupon(coupon.id)}
                      style={{
                        width: 36, height: 36, borderRadius: 10,
                        border: '1px solid #fde2e2', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                      <Trash2 size={16} color="#ef4444" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
