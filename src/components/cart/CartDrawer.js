'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from '@/components/StoreImage';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import { formatPrice } from '@/data/products';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getSubtotal,
    getTotalItems,
    getFreeShippingProgress,
    getFreeShippingRemaining,
    getShippingCost,
    hydrate,
  } = useCartStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const subtotal = getSubtotal();
  const totalItems = getTotalItems();
  const freeShippingProgress = getFreeShippingProgress();
  const freeShippingRemaining = getFreeShippingRemaining();
  const shippingCost = getShippingCost();

  return (
    <>
      <div
        className={`cart-drawer__backdrop ${isOpen ? 'cart-drawer__backdrop--visible' : ''}`}
        onClick={closeCart}
      />
      <div className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`} id="cart-drawer">
        {/* Header */}
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">
            Shopping Bag <span className="cart-drawer__count">({totalItems})</span>
          </h2>
          <button className="btn-icon" onClick={closeCart} aria-label="Close cart" id="cart-close">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <ShoppingBag size={64} className="cart-drawer__empty-icon" />
              <p style={{ fontSize: 'var(--text-lg)', fontWeight: 500, color: 'var(--color-jet)' }}>
                Your bag is empty
              </p>
              <p style={{ fontSize: 'var(--text-sm)' }}>
                Looks like you haven&apos;t added anything yet.
              </p>
              <button className="btn btn-primary" onClick={closeCart}>
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-drawer__item">
                <div style={{ position: 'relative', width: 80, height: 100, flexShrink: 0, backgroundColor: 'var(--color-gray-100)' }}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="80px"
                  />
                </div>
                <div className="cart-drawer__item-info">
                  <Link
                    href={`/product/${item.slug}`}
                    className="cart-drawer__item-name"
                    onClick={closeCart}
                  >
                    {item.name}
                  </Link>
                  <span className="cart-drawer__item-variant">
                    {item.size} / {item.color}
                  </span>
                  <span className="cart-drawer__item-price">
                    {formatPrice(item.price)}
                  </span>
                  <div className="cart-drawer__item-actions">
                    <div className="cart-drawer__quantity">
                      <button
                        className="cart-drawer__quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="cart-drawer__quantity-value">{item.quantity}</span>
                      <button
                        className="cart-drawer__quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      className="cart-drawer__item-remove"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            {/* Free Shipping Bar */}
            <div className="cart-drawer__shipping-bar">
              <p className="cart-drawer__shipping-text">
                {freeShippingRemaining > 0
                  ? `Add ${formatPrice(freeShippingRemaining)} more for FREE shipping`
                  : '🎉 You qualify for FREE shipping!'
                }
              </p>
              <div className="cart-drawer__shipping-progress">
                <div
                  className="cart-drawer__shipping-fill"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            <div className="cart-drawer__subtotal">
              <span className="cart-drawer__subtotal-label">
                Subtotal {shippingCost > 0 ? `(+ ${formatPrice(shippingCost)} shipping)` : '(Free shipping)'}
              </span>
              <span className="cart-drawer__subtotal-value">{formatPrice(subtotal)}</span>
            </div>

            <Link
              href="/checkout"
              className="btn btn-primary btn-full btn-lg"
              onClick={closeCart}
              id="checkout-btn"
              style={{ marginBottom: 'var(--space-3)', textAlign: 'center' }}
            >
              Checkout
            </Link>
            <button
              className="btn btn-ghost btn-full"
              onClick={closeCart}
              style={{ textAlign: 'center' }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
