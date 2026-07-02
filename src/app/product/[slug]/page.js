'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Minus, Plus, ChevronDown, Star, Truck, RotateCcw, Shield } from 'lucide-react';
import { getProductBySlug, products, formatPrice, getDiscountedPrice } from '@/data/products';
import { useCartStore } from '@/lib/store/cartStore';
import { useWishlistStore } from '@/lib/store/wishlistStore';
import { useToast } from '@/lib/ToastContext';
import ProductCard from '@/components/shop/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const product = getProductBySlug(params.slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('description');

  const { addItem, hydrate } = useCartStore();
  const { hydrate: hydrateWishlist, toggleItem } = useWishlistStore();
  const wishlistItems = useWishlistStore((state) => state.items);
  const { addToast } = useToast();

  useEffect(() => {
    hydrate();
    hydrateWishlist();
  }, [hydrate, hydrateWishlist]);

  useEffect(() => {
    if (!product) return;

    setSelectedImage(0);
    const inWishlist = wishlistItems.some((item) => item.id === product.id);
    setIsWishlisted(inWishlist);

    if (product.colors?.length > 0) {
      setSelectedColor(product.colors[0]);
    }

    if (product.sizes?.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product, wishlistItems]);

  if (!product) {
    return (
      <div className="container" style={{ padding: 'var(--space-32) 0', textAlign: 'center' }}>
        <h1 className="heading-3" style={{ marginBottom: 'var(--space-4)' }}>Product Not Found</h1>
        <p style={{ color: 'var(--color-gray-500)', marginBottom: 'var(--space-8)' }}>
          The product you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link href="/shop" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  const discountedPrice = getDiscountedPrice(product);
  const hasDiscount = product.discountPercent > 0;

  const handleWishlistToggle = () => {
    if (!product) return;
    const nextItems = toggleItem(product);
    const wasAdded = nextItems.some((item) => item.id === product.id);
    setIsWishlisted(wasAdded);
    addToast(
      wasAdded ? `Added "${product.name}" to Wishlist` : `Removed from Wishlist`,
      wasAdded ? 'success' : 'info'
    );
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      addToast('Please select a size', 'error');
      return;
    }
    addItem(product, selectedSize, selectedColor, quantity);
    setAddedToCart(true);
    addToast(`Added ${quantity} item(s) to bag`, 'success');
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const toggleAccordion = (key) => {
    setOpenAccordion(openAccordion === key ? '' : key);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < Math.floor(rating) ? 'var(--color-gold)' : 'none'}
        color={i < Math.floor(rating) ? 'var(--color-gold)' : 'var(--color-gray-300)'}
      />
    ));
  };

  return (
    <div className="page-enter" id={`product-${product.id}`}>
      <div className="container product-detail-shell">
        <div className="breadcrumb">
          <Link href="/" className="breadcrumb__link">Home</Link>
          <span className="breadcrumb__separator">/</span>
          <Link href="/shop" className="breadcrumb__link">Shop</Link>
          <span className="breadcrumb__separator">/</span>
          <Link href={`/shop/${product.category}`} className="breadcrumb__link" style={{ textTransform: 'capitalize' }}>
            {product.category}
          </Link>
          <span className="breadcrumb__separator">/</span>
          <span className="breadcrumb__current">{product.name}</span>
        </div>

        <div className="product-detail-grid">
          <section className="product-detail-gallery">
            <div className="product-detail-gallery__card">
              <div className="product-detail-image-wrap">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 55vw"
                  style={{ objectFit: 'cover', transition: 'transform 0.3s ease' }}
                  id="product-main-image"
                />
                <div className="product-detail-badges">
                  {product.isNew && <span className="badge badge-new">New</span>}
                  {hasDiscount && <span className="badge badge-sale">-{product.discountPercent}%</span>}
                </div>
              </div>

              <div className="product-detail-thumbs">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`product-detail-thumb ${selectedImage === idx ? 'product-detail-thumb--active' : ''}`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <Image src={img} alt="" fill sizes="76px" style={{ objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="product-detail-content">
            <div className="product-detail-card">
              <div className="product-detail-header">
                <div>
                  <p className="subheading product-detail-kicker">Premium Essentials</p>
                  <h1 className="heading-3 product-detail-title">{product.name}</h1>
                  <div className="product-detail-rating-row">
                    <div className="rating">{renderStars(product.rating)}</div>
                    <span className="product-detail-rating-text">{product.rating} · {product.reviewCount} reviews</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={`product-detail-wishlist ${isWishlisted ? 'product-detail-wishlist--active' : ''}`}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  onClick={handleWishlistToggle}
                >
                  <Heart size={18} />
                </button>
              </div>

              <div className="product-detail-price-row">
                <span style={{ fontSize: 'var(--text-2xl)', fontWeight: 700 }}>
                  {formatPrice(discountedPrice)}
                </span>
                {hasDiscount && (
                  <>
                    <span style={{ fontSize: 'var(--text-lg)', color: 'var(--color-gray-400)', textDecoration: 'line-through' }}>
                      {formatPrice(product.basePrice)}
                    </span>
                    <span className="badge badge-sale">{product.discountPercent}% OFF</span>
                  </>
                )}
              </div>

              <p className="product-detail-description">{product.description}</p>

              <div className="product-detail-section">
                <div className="product-detail-section__label">
                  <span>Color</span>
                  <span className="product-detail-section__value">{selectedColor?.name}</span>
                </div>
                <div className="product-detail-color-row">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      className={`color-selector__btn ${selectedColor?.name === color.name ? 'color-selector__btn--active' : ''}`}
                      style={{
                        backgroundColor: color.hex,
                        border: color.hex === '#FFFFFF' ? '1px solid var(--color-gray-300)' : undefined,
                      }}
                      onClick={() => setSelectedColor(color)}
                      aria-label={color.name}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              <div className="product-detail-section">
                <div className="product-detail-section__label">
                  <span>Size</span>
                  <span className="product-detail-section__value">{selectedSize || 'Select a size'}</span>
                </div>
                <div className="size-selector">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`size-selector__btn product-detail__size-btn ${selectedSize === size ? 'size-selector__btn--active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="product-detail-actions">
                <div className="product-detail-quantity-block">
                  <span className="product-detail-section__label">Quantity</span>
                  <div className="quantity-selector">
                    <button
                      type="button"
                      className="quantity-selector__btn"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="quantity-selector__value">{quantity}</span>
                    <button
                      type="button"
                      className="quantity-selector__btn"
                      onClick={() => setQuantity(quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="product-detail-action-buttons">
                  <button
                    type="button"
                    className={`btn ${addedToCart ? 'btn-gold' : 'btn-primary'} btn-lg product-detail-cart-btn`}
                    onClick={handleAddToCart}
                    id="add-to-cart"
                  >
                    {addedToCart ? '✓ Added to Bag!' : 'Add to Bag'}
                  </button>
                  <button
                    type="button"
                    className={`btn btn-secondary product-detail-wishlist-btn ${isWishlisted ? 'product-detail-wishlist-btn--active' : ''}`}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    onClick={handleWishlistToggle}
                  >
                    <Heart size={18} />
                  </button>
                </div>
              </div>

              <div className="product-detail-trust">
                <div className="product-detail-trust-item">
                  <Truck size={18} />
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-600)' }}>Free Shipping<br />above ₹999</p>
                </div>
                <div className="product-detail-trust-item">
                  <RotateCcw size={18} />
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-600)' }}>30-Day Easy<br />Returns</p>
                </div>
                <div className="product-detail-trust-item">
                  <Shield size={18} />
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-600)' }}>Secure<br />Payments</p>
                </div>
              </div>

              <div className="accordion">
                <div className="accordion__item">
                  <button
                    className="accordion__trigger"
                    onClick={() => toggleAccordion('description')}
                    aria-expanded={openAccordion === 'description'}
                  >
                    Description
                    <ChevronDown size={16} className="accordion__trigger-icon" />
                  </button>
                  <div className={`accordion__content ${openAccordion === 'description' ? 'accordion__content--open' : ''}`}>
                    <div className="accordion__body">
                      <p>{product.description}</p>
                      {product.features && (
                        <ul style={{ marginTop: 'var(--space-4)', paddingLeft: 'var(--space-5)' }}>
                          {product.features.map((f, i) => (
                            <li key={i} style={{ listStyle: 'disc', marginBottom: 'var(--space-1)' }}>{f}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>

                <div className="accordion__item">
                  <button
                    className="accordion__trigger"
                    onClick={() => toggleAccordion('material')}
                    aria-expanded={openAccordion === 'material'}
                  >
                    Material & Care
                    <ChevronDown size={16} className="accordion__trigger-icon" />
                  </button>
                  <div className={`accordion__content ${openAccordion === 'material' ? 'accordion__content--open' : ''}`}>
                    <div className="accordion__body">
                      <p><strong>Material:</strong> {product.material}</p>
                      <p style={{ marginTop: 'var(--space-2)' }}><strong>Care:</strong> {product.care}</p>
                    </div>
                  </div>
                </div>

                <div className="accordion__item">
                  <button
                    className="accordion__trigger"
                    onClick={() => toggleAccordion('shipping')}
                    aria-expanded={openAccordion === 'shipping'}
                  >
                    Shipping & Returns
                    <ChevronDown size={16} className="accordion__trigger-icon" />
                  </button>
                  <div className={`accordion__content ${openAccordion === 'shipping' ? 'accordion__content--open' : ''}`}>
                    <div className="accordion__body">
                      <p><strong>Shipping:</strong> Free standard shipping on orders above ₹999. Standard delivery in 5-7 business days. Express delivery available.</p>
                      <p style={{ marginTop: 'var(--space-2)' }}><strong>Returns:</strong> We offer 30-day hassle-free returns. Items must be unworn, unwashed, and in original packaging with tags attached.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: 'var(--space-24)' }}>
            <h2 className="heading-4" style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
              You May Also Like
            </h2>
            <div className="product-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
