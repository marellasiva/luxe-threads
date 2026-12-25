'use client';

import Image from '@/components/StoreImage';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, X, Save, ImagePlus } from 'lucide-react';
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

export default function AddProductPage() {
  const router = useRouter();
  const { addProduct } = useProductStore();

  const [form, setForm] = useState({
    name: '',
    description: '',
    category: 'men',
    subcategory: '',
    basePrice: '',
    discountPercent: 0,
    material: '',
    care: 'Machine wash cold, tumble dry low',
    isNew: true,
    isBestseller: false,
  });

  const [imageUrls, setImageUrls] = useState(['']);
  const [selectedSizes, setSelectedSizes] = useState(['S', 'M', 'L', 'XL']);
  const [selectedColors, setSelectedColors] = useState([DEFAULT_COLORS[0]]);
  const [features, setFeatures] = useState(['']);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const update = (field, value) => setForm({ ...form, [field]: value });

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.find((c) => c.name === color.name)
        ? prev.filter((c) => c.name !== color.name)
        : [...prev, color]
    );
  };

  const updateImageUrl = (index, value) => {
    const updated = [...imageUrls];
    updated[index] = value;
    setImageUrls(updated);
  };

  const addImageUrl = () => setImageUrls([...imageUrls, '']);
  const removeImageUrl = (index) => setImageUrls(imageUrls.filter((_, i) => i !== index));

  const updateFeature = (index, value) => {
    const updated = [...features];
    updated[index] = value;
    setFeatures(updated);
  };

  const addFeature = () => setFeatures([...features, '']);
  const removeFeature = (index) => setFeatures(features.filter((_, i) => i !== index));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Product name is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.basePrice || Number(form.basePrice) <= 0) errs.basePrice = 'Valid price is required';
    if (!form.subcategory.trim()) errs.subcategory = 'Subcategory is required';
    const validImages = imageUrls.filter((u) => u.trim());
    if (validImages.length === 0) errs.images = 'At least one image URL is required';
    if (selectedSizes.length === 0) errs.sizes = 'Select at least one size';
    if (selectedColors.length === 0) errs.colors = 'Select at least one color';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      window.scrollTo(0, 0);
      return;
    }
    setErrors({});
    setSaving(true);

    const product = {
      ...form,
      basePrice: Number(form.basePrice),
      discountPercent: Number(form.discountPercent) || 0,
      images: imageUrls.filter((u) => u.trim()),
      sizes: selectedSizes,
      colors: selectedColors,
      features: features.filter((f) => f.trim()),
      rating: 4.0,
      reviewCount: 0,
    };

    addProduct(product);

    setTimeout(() => {
      router.push('/admin/products');
    }, 500);
  };

  const inputStyle = {
    width: '100%', padding: '10px 14px',
    border: '1px solid #e2e8f0', borderRadius: 8,
    fontSize: 14, outline: 'none', backgroundColor: '#fff',
  };

  const errorInputStyle = { ...inputStyle, borderColor: '#ef4444' };

  const labelStyle = { display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 };

  return (
    <div id="admin-add-product" style={{ maxWidth: 900, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
        <Link
          href="/admin/products"
          style={{
            width: 36, height: 36, borderRadius: 8,
            border: '1px solid #e2e8f0', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: '#64748b', textDecoration: 'none',
          }}
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a' }}>Add New Product</h1>
          <p style={{ fontSize: 14, color: '#64748b' }}>Fill in the details to add a product to your store</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* Left Column — Main Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Basic Info Card */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', marginBottom: 20 }}>Basic Information</h2>

              <div style={{ marginBottom: 16 }}>
                <label htmlFor="prod-name" style={labelStyle}>Product Name *</label>
                <input id="prod-name" style={errors.name ? errorInputStyle : inputStyle} value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Premium Linen Shirt" />
                {errors.name && <p style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.name}</p>}
              </div>

              <div style={{ marginBottom: 16 }}>
                <label htmlFor="prod-desc" style={labelStyle}>Description *</label>
                <textarea id="prod-desc" style={{ ...inputStyle, resize: 'vertical' }} rows={4} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Write a compelling product description..." />
                {errors.description && <p style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.description}</p>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label htmlFor="prod-category" style={labelStyle}>Category *</label>
                  <select id="prod-category" style={inputStyle} value={form.category} onChange={(e) => update('category', e.target.value)}>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="prod-subcategory" style={labelStyle}>Subcategory *</label>
                  <input id="prod-subcategory" style={errors.subcategory ? errorInputStyle : inputStyle} value={form.subcategory} onChange={(e) => update('subcategory', e.target.value)} placeholder="e.g. shirts, dresses" />
                  {errors.subcategory && <p style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.subcategory}</p>}
                </div>
              </div>
            </div>

            {/* Pricing Card */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', marginBottom: 20 }}>Pricing</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label htmlFor="prod-price" style={labelStyle}>Base Price (₹) *</label>
                  <input id="prod-price" type="number" style={errors.basePrice ? errorInputStyle : inputStyle} value={form.basePrice} onChange={(e) => update('basePrice', e.target.value)} placeholder="2999" min="0" />
                  {errors.basePrice && <p style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.basePrice}</p>}
                </div>
                <div>
                  <label htmlFor="prod-discount" style={labelStyle}>Discount (%)</label>
                  <input id="prod-discount" type="number" style={inputStyle} value={form.discountPercent} onChange={(e) => update('discountPercent', e.target.value)} placeholder="0" min="0" max="90" />
                </div>
              </div>
              {form.basePrice > 0 && form.discountPercent > 0 && (
                <p style={{ fontSize: 13, color: '#10b981', marginTop: 12, fontWeight: 500 }}>
                  Final Price: ₹{Math.round(form.basePrice * (1 - form.discountPercent / 100)).toLocaleString('en-IN')}
                </p>
              )}
            </div>

            {/* Material & Care */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', marginBottom: 20 }}>Material & Care</h2>
              <div style={{ marginBottom: 16 }}>
                <label htmlFor="prod-material" style={labelStyle}>Material</label>
                <input id="prod-material" style={inputStyle} value={form.material} onChange={(e) => update('material', e.target.value)} placeholder="e.g. 100% Premium Cotton" />
              </div>
              <div>
                <label htmlFor="prod-care" style={labelStyle}>Care Instructions</label>
                <input id="prod-care" style={inputStyle} value={form.care} onChange={(e) => update('care', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Right Column — Media & Variants */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Images Card */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', marginBottom: 4 }}>Product Images</h2>
              <p style={{ fontSize: 13, color: '#94a3b8', marginBottom: 16 }}>Add Unsplash or external image URLs</p>

              {imageUrls.map((url, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input
                    style={inputStyle}
                    value={url}
                    onChange={(e) => updateImageUrl(idx, e.target.value)}
                    placeholder={`Image URL ${idx + 1}`}
                  />
                  {imageUrls.length > 1 && (
                    <button type="button" onClick={() => removeImageUrl(idx)} style={{ width: 36, height: 38, borderRadius: 8, border: '1px solid #fecaca', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444', backgroundColor: '#fff', cursor: 'pointer', flexShrink: 0 }}>
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))}
              {errors.images && <p style={{ fontSize: 12, color: '#ef4444', marginBottom: 8 }}>{errors.images}</p>}
              <button type="button" onClick={addImageUrl} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6366f1', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, padding: '4px 0' }}>
                <ImagePlus size={14} /> Add Another Image
              </button>

              {/* Preview */}
              {imageUrls[0]?.trim() && (
                <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                  {imageUrls.filter((u) => u.trim()).map((url, i) => (
                    <div key={i} style={{ width: 64, height: 80, borderRadius: 6, overflow: 'hidden', backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                      <Image width={128} height={128} unoptimized src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sizes Card */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', marginBottom: 16 }}>Sizes *</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {DEFAULT_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    style={{
                      width: 44, height: 44, borderRadius: 8,
                      border: selectedSizes.includes(size) ? '2px solid #6366f1' : '1px solid #e2e8f0',
                      backgroundColor: selectedSizes.includes(size) ? '#eef2ff' : '#fff',
                      color: selectedSizes.includes(size) ? '#6366f1' : '#64748b',
                      fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {errors.sizes && <p style={{ fontSize: 12, color: '#ef4444', marginTop: 8 }}>{errors.sizes}</p>}
            </div>

            {/* Colors Card */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', marginBottom: 16 }}>Colors *</h2>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {DEFAULT_COLORS.map((color) => {
                  const isSelected = selectedColors.find((c) => c.name === color.name);
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => toggleColor(color)}
                      title={color.name}
                      style={{
                        width: 36, height: 36, borderRadius: '50%',
                        backgroundColor: color.hex, cursor: 'pointer',
                        border: isSelected ? '3px solid #6366f1' : (color.hex === '#FFFFFF' ? '1px solid #d1d5db' : '2px solid transparent'),
                        outline: isSelected ? '2px solid #c7d2fe' : 'none',
                        outlineOffset: 2,
                      }}
                    />
                  );
                })}
              </div>
              <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 8 }}>
                Selected: {selectedColors.map((c) => c.name).join(', ')}
              </p>
              {errors.colors && <p style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>{errors.colors}</p>}
            </div>

            {/* Features Card */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', marginBottom: 16 }}>Features / Highlights</h2>
              {features.map((f, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input style={inputStyle} value={f} onChange={(e) => updateFeature(idx, e.target.value)} placeholder={`Feature ${idx + 1}`} />
                  {features.length > 1 && (
                    <button type="button" onClick={() => removeFeature(idx)} style={{ width: 36, height: 38, borderRadius: 8, border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', backgroundColor: '#fff', cursor: 'pointer', flexShrink: 0 }}>
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))}
              <button type="button" onClick={addFeature} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6366f1', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>
                <Plus size={14} /> Add Feature
              </button>
            </div>

            {/* Status Toggles */}
            <div style={{ backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9', padding: 24 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: '#0f172a', marginBottom: 16 }}>Status</h2>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.isNew} onChange={(e) => update('isNew', e.target.checked)} style={{ width: 18, height: 18, accentColor: '#6366f1' }} />
                <span style={{ fontSize: 14 }}>Mark as New Arrival</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.isBestseller} onChange={(e) => update('isBestseller', e.target.checked)} style={{ width: 18, height: 18, accentColor: '#6366f1' }} />
                <span style={{ fontSize: 14 }}>Mark as Bestseller</span>
              </label>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', gap: 12,
          marginTop: 24, padding: '20px 24px',
          backgroundColor: '#fff', borderRadius: 12, border: '1px solid #f1f5f9',
        }}>
          <Link href="/admin/products" style={{
            padding: '10px 24px', backgroundColor: '#f1f5f9',
            border: 'none', borderRadius: 8, fontSize: 14,
            fontWeight: 500, color: '#475569', textDecoration: 'none',
          }}>
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            id="save-product"
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 28px', backgroundColor: saving ? '#94a3b8' : '#6366f1',
              border: 'none', borderRadius: 8, fontSize: 14,
              fontWeight: 600, color: '#fff', cursor: saving ? 'default' : 'pointer',
              boxShadow: '0 1px 3px rgba(99,102,241,0.3)',
            }}
          >
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Product'}
          </button>
        </div>
      </form>
    </div>
  );
}
