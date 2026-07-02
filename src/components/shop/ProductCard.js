'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { formatPrice, getDiscountedPrice } from '@/data/products';
import { useWishlistStore } from '@/lib/store/wishlistStore';
import { useToast } from '@/lib/ToastContext';

export default function ProductCard({ product }) {
  const discountedPrice = getDiscountedPrice(product);
  const hasDiscount = product.discountPercent > 0;
  const { hydrate, toggleItem } = useWishlistStore();
  const wishlistItems = useWishlistStore((state) => state.items);
  const { addToast } = useToast();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    hydrate();
    setIsHydrated(true);
  }, [hydrate]);

  useEffect(() => {
    if (!isHydrated) return;
    const inWishlist = wishlistItems.some((item) => item.id === product.id);
    setIsWishlisted(inWishlist);
  }, [isHydrated, wishlistItems, product.id]);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
    const wouldBeInWishlist = !isWishlisted;
    setIsWishlisted(wouldBeInWishlist);
    addToast(
      wouldBeInWishlist ? `Added "${product.name}" to Wishlist` : `Removed from Wishlist`,
      wouldBeInWishlist ? 'success' : 'info'
    );
  };

  return (
    <div className="product-card" id={`product-${product.id}`}>
      <Link href={`/product/${product.slug}`}>
        <div className="product-card__image-wrapper">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="product-card__image"
            style={{ objectFit: 'cover' }}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="product-card__image--hover"
              style={{ objectFit: 'cover' }}
            />
          )}

          {/* Badges */}
          <div className="product-card__badges">
            {product.isNew && <span className="badge badge-new">New</span>}
            {hasDiscount && <span className="badge badge-sale">-{product.discountPercent}%</span>}
            {product.isBestseller && !product.isNew && <span className="badge badge-bestseller">Bestseller</span>}
          </div>

          {/* Wishlist */}
          <button
            type="button"
            className={`product-card__wishlist ${isWishlisted ? 'product-card__wishlist--active' : ''}`}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={handleWishlistToggle}
          >
            <Heart size={16} />
          </button>

          {/* Quick Add */}
          <button
            className="product-card__quick-add"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            Quick Add
          </button>
        </div>

        <div className="product-card__info">
          <h3 className="product-card__name">{product.name}</h3>
          <div className="product-card__price">
            <span className="product-card__price-current">
              {formatPrice(discountedPrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="product-card__price-original">
                  {formatPrice(product.basePrice)}
                </span>
                <span className="product-card__price-discount">
                  {product.discountPercent}% OFF
                </span>
              </>
            )}
          </div>

          {/* Color Dots */}
          {product.colors && product.colors.length > 1 && (
            <div className="product-card__colors">
              {product.colors.slice(0, 4).map((color) => (
                <span
                  key={color.name}
                  className="product-card__color-dot"
                  style={{
                    backgroundColor: color.hex,
                    border: color.hex === '#FFFFFF' ? '1px solid var(--color-gray-300)' : undefined,
                  }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)', alignSelf: 'center' }}>
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}
