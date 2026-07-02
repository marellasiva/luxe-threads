'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, X, Save, ImagePlus, Trash2 } from 'lucide-react';
import { useProductStore } from '@/lib/store/productStore';

const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const DEFAULT_COLORS = [
  { name: 'Black', hex: '#0A0A0A' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy', hex: '#1B2A4A' },
  { name: 'Charcoal', hex: '#36454F' },
  { name: 'Beige', hex: '#D4C5A9' },
  { name: 'Olive', hex: '#556B2F' },
  { name: 'Burgundy', hex: '#722F37' },
  { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Dusty Rose', hex: '#DCAE96' },
  { name: 'Sage', hex: '#B2AC88' },
  { name: 'Indigo', hex: '#3F5277' },
  { name: 'Camel', hex: '#C19A6B' },
];

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const { hydrate, isHydrated, getProductById, updateProduct, deleteProduct } = useProductStore();

  const [form, setForm] = useState(null);
  const [imageUrls, setImageUrls] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [features, setFeatures] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => { hydrate(); }, [hydrate]);

  useEffect(() => {
    if (isHydrated && !form) {
      const product = getProductById(params.id);
      if (product) {
        setForm({
          name: product.name,
          description: product.description,
          category: product.category,
          subcategory: product.subcategory || '',
          basePrice: product.basePrice,
          discountPercent: product.discountPercent || 0,
          material: product.material || '',
          care: product.care || '',
          isNew: product.isNew || false,
          isBestseller: product.isBestseller || false,
        });
        setImageUrls(product.images || ['']);
        setSelectedSizes(product.sizes || []);
        setSelectedColors(product.colors || []);
        setFeatures(product.features || ['']);
      }
    }
  }, [isHydrated, params.id, getProductById, form]);

  if (!isHydrated) return <div style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>Loading...</div>;
  if (!form) return (
    <div style={{ textAlign: 'center', padding: 60 }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Product Not Found</h2>
      <p style={{ color: '#64748b', marginBottom: 20 }}>The product you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/admin/products" style={{ color: '#6366f1', fontWeight: 500, textDecoration: 'none' }}>← Back to Products</Link>
    </div>
  );

  const update = (field, value) => setForm({ ...form, [field]: value });
  const toggleSize = (size) => setSelectedSizes((prev) => prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]);
  const toggleColor = (color) => setSelectedColors((prev) => prev.find((c) => c.name === color.name) ? prev.filter((c) => c.name !== color.name) : [...prev, color]);
  const updateImageUrl = (i, v) => { const u = [...imageUrls]; u[i] = v; setImageUrls(u); };
  const addImageUrl = () => setImageUrls([...imageUrls, '']);
  const removeImageUrl = (i) => setImageUrls(imageUrls.filter((_, j) => j !== i));
  const updateFeature = (i, v) => { const u = [...features]; u[i] = v; setFeatures(u); };
  const addFeature = () => setFeatures([...features, '']);
  const removeFeature = (i) => setFeatures(features.filter((_, j) => j !== i));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.description.trim()) errs.description = 'Required';
    if (!form.basePrice || Number(form.basePrice) <= 0) errs.basePrice = 'Required';
    if (imageUrls.filter((u) => u.trim()).length === 0) errs.images = 'At least one image';
    if (selectedSizes.length === 0) errs.sizes = 'At least one size';
    if (selectedColors.length === 0) errs.colors = 'At least one color';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSaving(true);
    updateProduct(params.id, {
      ...form,
      basePrice: Number(form.basePrice),
      discountPercent: Number(form.discountPercent) || 0,
      images: imageUrls.filter((u) => u.trim()),
      sizes: selectedSizes,
      colors: selectedColors,
      features: features.filter((f) => f.trim()),
    });

    setTimeout(() => router.push('/admin/products'), 500);
  };

  const handleDelete = () => {
    deleteProduct(params.id);
    router.push('/admin/products');
  };

  const inputStyle = { width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 14, outline: 'none', backgroundColor: '#fff' };
  const labelStyle = { display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 };

  return (
    <div id="admin-edit-product" style={{ maxWidth: 900, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link href="/admin/products" style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', textDecoration: 'none' }}>
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a' }}>Edit Product</h1>
            <p style={{ fontSize: 14, color: '#64748b' }}>ID: {params.id}</p>
          </div>
        </div>
        <button onClick={() => setShowDelete(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, color: '#ef4444', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
          <Trash2 size={14} /> Delete
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Basic Information</h2>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Product Name *</label>
                <input style={errors.name ? { ...inputStyle, borderColor: '#ef4444' } : inputStyle} value={form.name} onChange={(e) => update('name', e.target.value)} />
                {errors.name && <p style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.name}</p>}
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Description *</label>
                <textarea style={{ ...inputStyle, resize: 'vertical' }} rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} />
                {errors.description && <p style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.description}</p>}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={labelStyle}>Category</label>
                  <select style={inputStyle} value={form.category} onChange={(e) => update('category', e.target.value)}>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Subcategory</label>
                  <input style={inputStyle} value={form.subcategory} onChange={(e) => update('subcategory', e.target.value)} />
                </div>
              </div>
            </div>

            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Pricing</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={labelStyle}>Base Price (₹) *</label>
                  <input type="number" style={errors.basePrice ? { ...inputStyle, borderColor: '#ef4444' } : inputStyle} value={form.basePrice} onChange={(e) => update('basePrice', e.target.value)} min="0" />
                </div>
                <div>
                  <label style={labelStyle}>Discount (%)</label>
                  <input type="number" style={inputStyle} value={form.discountPercent} onChange={(e) => update('discountPercent', e.target.value)} min="0" max="90" />
                </div>
              </div>
              {form.basePrice > 0 && form.discountPercent > 0 && (
                <p style={{ fontSize: 13, color: '#10b981', marginTop: 12, fontWeight: 500 }}>
                  Final Price: ₹{Math.round(form.basePrice * (1 - form.discountPercent / 100)).toLocaleString('en-IN')}
                </p>
              )}
            </div>

            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Material & Care</h2>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Material</label>
                <input style={inputStyle} value={form.material} onChange={(e) => update('material', e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>Care Instructions</label>
                <input style={inputStyle} value={form.care} onChange={(e) => update('care', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Images */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Images</h2>
              {imageUrls.map((url, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input style={inputStyle} value={url} onChange={(e) => updateImageUrl(idx, e.target.value)} placeholder={`Image URL ${idx + 1}`} />
                  {imageUrls.length > 1 && (
                    <button type="button" onClick={() => removeImageUrl(idx)} style={{ width: 36, height: 38, borderRadius: 8, border: '1px solid #fecaca', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', backgroundColor: '#fff', cursor: 'pointer', flexShrink: 0 }}><X size={14} /></button>
                  )}
                </div>
              ))}
              {errors.images && <p style={{ fontSize: 12, color: '#ef4444', marginBottom: 8 }}>{errors.images}</p>}
              <button type="button" onClick={addImageUrl} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6366f1', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}><ImagePlus size={14} /> Add Image</button>
              {imageUrls[0]?.trim() && (
                <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                  {imageUrls.filter((u) => u.trim()).map((url, i) => (
                    <div key={i} style={{ width: 64, height: 80, borderRadius: 6, overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
                      <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.target.style.display = 'none'; }} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sizes */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Sizes</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {DEFAULT_SIZES.map((size) => (
                  <button key={size} type="button" onClick={() => toggleSize(size)} style={{ width: 44, height: 44, borderRadius: 8, border: selectedSizes.includes(size) ? '2px solid #6366f1' : '1px solid #e2e8f0', backgroundColor: selectedSizes.includes(size) ? '#eef2ff' : '#fff', color: selectedSizes.includes(size) ? '#6366f1' : '#64748b', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>{size}</button>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Colors</h2>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {DEFAULT_COLORS.map((color) => {
                  const sel = selectedColors.find((c) => c.name === color.name);
                  return (
                    <button key={color.name} type="button" onClick={() => toggleColor(color)} title={color.name} style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: color.hex, cursor: 'pointer', border: sel ? '3px solid #6366f1' : (color.hex === '#FFFFFF' ? '1px solid #d1d5db' : '2px solid transparent'), outline: sel ? '2px solid #c7d2fe' : 'none', outlineOffset: 2 }} />
                  );
                })}
              </div>
              <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 8 }}>Selected: {selectedColors.map((c) => c.name).join(', ')}</p>
            </div>

            {/* Features */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Features</h2>
              {features.map((f, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input style={inputStyle} value={f} onChange={(e) => updateFeature(idx, e.target.value)} placeholder={`Feature ${idx + 1}`} />
                  {features.length > 1 && (
                    <button type="button" onClick={() => removeFeature(idx)} style={{ width: 36, height: 38, borderRadius: 8, border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', backgroundColor: '#fff', cursor: 'pointer', flexShrink: 0 }}><X size={14} /></button>
                  )}
                </div>
              ))}
              <button type="button" onClick={addFeature} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6366f1', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}><Plus size={14} /> Add Feature</button>
            </div>

            {/* Status */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Status</h2>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.isNew} onChange={(e) => update('isNew', e.target.checked)} style={{ width: 18, height: 18, accentColor: '#6366f1' }} />
                <span style={{ fontSize: 14 }}>New Arrival</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.isBestseller} onChange={(e) => update('isBestseller', e.target.checked)} style={{ width: 18, height: 18, accentColor: '#6366f1' }} />
                <span style={{ fontSize: 14 }}>Bestseller</span>
              </label>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24, padding: '20px 24px', backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9' }}>
          <Link href="/admin/products" style={{ padding: '10px 24px', backgroundColor: '#f1f5f9', borderRadius: 8, fontSize: 14, fontWeight: 500, color: '#475569', textDecoration: 'none', border: 'none' }}>Cancel</Link>
          <button type="submit" disabled={saving} id="update-product" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 28px', backgroundColor: saving ? '#94a3b8' : '#6366f1', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, color: '#fff', cursor: saving ? 'default' : 'pointer', boxShadow: '0 1px 3px rgba(99,102,241,0.3)' }}>
            <Save size={16} /> {saving ? 'Saving...' : 'Update Product'}
          </button>
        </div>
      </form>

      {/* Delete Modal */}
      {showDelete && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#fff', borderRadius: 16, padding: 32, maxWidth: 400, width: '90%', textAlign: 'center' }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Delete this product?</h3>
            <p style={{ fontSize: 14, color: '#64748b', marginBottom: 24 }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button onClick={() => setShowDelete(false)} style={{ padding: '10px 24px', backgroundColor: '#f1f5f9', border: 'none', borderRadius: 8, fontSize: 14, cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleDelete} style={{ padding: '10px 24px', backgroundColor: '#ef4444', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, color: '#fff', cursor: 'pointer' }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
