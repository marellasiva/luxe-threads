'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ChevronRight, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlistStore } from '@/lib/store/wishlistStore';
import { useCartStore } from '@/lib/store/cartStore';
import { useToast } from '@/lib/ToastContext';
import { products } from '@/data/products';
import ConfirmationModal from '@/components/ConfirmationModal';

export default function WishlistPage() {
  const { hydrate, toggleItem } = useWishlistStore();
  const [items, setItems] = useState([]);
  const { addItem: addToCart } = useCartStore();
  const { addToast } = useToast();
  const [isHydrated, setIsHydrated] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Subscribe to store changes
  useEffect(() => {
    // Initial hydration
    hydrate();
    
    // Subscribe to store updates
    const unsubscribe = useWishlistStore.subscribe(
      (state) => state.items,
      (newItems) => {
        console.log('Wishlist items updated:', newItems);
        setItems(newItems);
      }
    );

    setIsHydrated(true);

    return () => unsubscribe();
  }, [hydrate]);

  if (!isHydrated) {
    return (
      <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-20)' }}>
        <p>Loading...</p>
      </div>
    );
  }

  // Get full product details for wishlist items
  const wishlistProducts = items
    .map((item) => products.find((p) => p.id === item.id))
    .filter(Boolean);

  const handleMoveToCart = (product) => {
    if (!product) return;
    const size = product.sizes?.[0];
    const color = product.colors?.[0];
    if (!size || !color) {
      addToast('Could not add to cart', 'error');
      return;
    }
    addToCart(product, size, color, 1);
    addToast(`Moved "${product.name}" to Cart`, 'success');
  };

  const handleRemoveClick = (product) => {
    console.log('Remove clicked for:', product.id, product.name);
    setConfirmDelete(product);
  };

  const handleConfirmRemove = () => {
    if (!confirmDelete) return;
    console.log('Confirming removal of:', confirmDelete.id, confirmDelete.name);
    const removedProduct = confirmDelete;
    const result = toggleItem(removedProduct);
    console.log('After toggle, items are:', result);
    addToast(`Removed "${removedProduct.name}" from Wishlist`, 'success');
    setConfirmDelete(null);
  };

  return (
    <>
      <div className="container" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-20)' }} id="wishlist-page">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
          <Link href="/account" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)' }}>Account</Link>
          <ChevronRight size={14} style={{ color: 'var(--color-gray-400)' }} />
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>Wishlist</span>
        </div>
        <h1 className="heading-3" style={{ marginBottom: 'var(--space-2)' }}>My Wishlist</h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-500)', marginBottom: 'var(--space-10)' }}>
          {wishlistProducts.length} item{wishlistProducts.length !== 1 ? 's' : ''} saved
        </p>

        {wishlistProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-20) 0' }}>
            <Heart size={48} style={{ color: 'var(--color-gray-300)', margin: '0 auto var(--space-4)' }} />
            <p style={{ fontSize: 'var(--text-lg)', fontWeight: 500, marginBottom: 'var(--space-2)' }}>Your wishlist is empty</p>
            <p style={{ color: 'var(--color-gray-500)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-6)' }}>Save items you love to your wishlist</p>
            <Link href="/shop" className="btn btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-8)' }}>
            {wishlistProducts.map((product) => (
              <div key={product.id} className="wishlist-card" id={`wishlist-${product.id}`}>
                <Link href={`/product/${product.slug}`} style={{ flex: 1, overflow: 'hidden', display: 'block' }}>
                  <div className="wishlist-card__image-wrapper">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="wishlist-card__image"
                      style={{ objectFit: 'cover' }}
                    />
                    <button
                      type="button"
                      className="wishlist-card__heart"
                      aria-label="Remove from wishlist"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleRemoveClick(product);
                      }}
                      title="Remove from Wishlist"
                    >
                      <Heart size={20} fill="currentColor" />
                    </button>
                  </div>

                  <div className="wishlist-card__content">
                    <h3 className="wishlist-card__name">{product.name}</h3>
                    <p className="wishlist-card__meta">
                      {product.colors?.length > 0 && `${product.colors[0].name} • `}
                      {product.sizes?.length > 0 && `${product.sizes[0]}`}
                    </p>
                    <div className="wishlist-card__price">
                      <span className="wishlist-card__price-current">
                        ₹{Math.round(product.basePrice * (1 - (product.discountPercent || 0) / 100))}
                      </span>
                      {product.discountPercent > 0 && (
                        <>
                          <span className="wishlist-card__price-original">
                            ₹{product.basePrice}
                          </span>
                          <span className="wishlist-card__discount">
                            {product.discountPercent}% OFF
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </Link>

                <div className="wishlist-card__footer">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm wishlist-card__move-btn"
                    onClick={() => handleMoveToCart(product)}
                    title="Add to Shopping Bag"
                  >
                    <ShoppingBag size={16} />
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    className="wishlist-card__remove-btn"
                    onClick={() => handleRemoveClick(product)}
                    aria-label="Remove from wishlist"
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmationModal
        isOpen={!!confirmDelete}
        title="Remove from Wishlist?"
        message={confirmDelete ? `Remove "${confirmDelete.name}" from your wishlist?` : ''}
        onConfirm={handleConfirmRemove}
        onCancel={() => setConfirmDelete(null)}
        isDangerous={true}
      />
    </>
  );
}
