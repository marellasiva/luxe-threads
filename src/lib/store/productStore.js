import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products as initialProducts } from '@/data/products';

export const useProductStore = create(
  persist(
    (set, get) => ({
      products: [],
      isHydrated: false,

      hydrate: () => {
        const state = get();
        if (!state.isHydrated) {
          // If no products saved yet, initialize with default data
          if (state.products.length === 0) {
            set({ products: initialProducts, isHydrated: true });
          } else {
            set({ isHydrated: true });
          }
        }
      },

      addProduct: (product) => {
        const id = 'p' + Date.now().toString(36);
        const slug = product.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        const newProduct = {
          ...product,
          id,
          slug,
          rating: product.rating || 4.0,
          reviewCount: product.reviewCount || 0,
          isNew: product.isNew ?? true,
          isBestseller: product.isBestseller ?? false,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ products: [newProduct, ...state.products] }));
        return newProduct;
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) => {
            if (p.id === id) {
              const updated = { ...p, ...updates };
              // Regenerate slug if name changed
              if (updates.name && updates.name !== p.name) {
                updated.slug = updates.name
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)/g, '');
              }
              return updated;
            }
            return p;
          }),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      getProductById: (id) => {
        return get().products.find((p) => p.id === id);
      },

      getProductBySlug: (slug) => {
        return get().products.find((p) => p.slug === slug);
      },

      getProductsByCategory: (category) => {
        return get().products.filter((p) => p.category === category);
      },

      getNewArrivals: () => {
        return get().products.filter((p) => p.isNew);
      },

      getTrendingProducts: () => {
        return [...get().products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8);
      },

      getDiscountedProducts: () => {
        return get().products.filter((p) => p.discountPercent > 0);
      },

      getStats: () => {
        const products = get().products;
        const totalProducts = products.length;
        const menProducts = products.filter((p) => p.category === 'men').length;
        const womenProducts = products.filter((p) => p.category === 'women').length;
        const onSale = products.filter((p) => p.discountPercent > 0).length;
        const newArrivals = products.filter((p) => p.isNew).length;
        const avgPrice = totalProducts > 0
          ? Math.round(products.reduce((sum, p) => sum + p.basePrice, 0) / totalProducts)
          : 0;
        return { totalProducts, menProducts, womenProducts, onSale, newArrivals, avgPrice };
      },

      resetToDefaults: () => {
        set({ products: initialProducts });
      },
    }),
    {
      name: 'luxe-threads-products',
      // Manual hydration to avoid SSR mismatch
      skipHydration: true,
    }
  )
);
