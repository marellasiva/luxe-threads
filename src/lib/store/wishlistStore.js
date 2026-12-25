import { create } from 'zustand';

const getStoredWishlist = () => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('luxe-wishlist');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveWishlist = (items) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('luxe-wishlist', JSON.stringify(items));
  } catch {
    // localStorage unavailable
  }
};

export const useWishlistStore = create((set, get) => ({
  items: [],
  isHydrated: false,

  hydrate: () => {
    set({ items: getStoredWishlist(), isHydrated: true });
  },

  toggleItem: (product) => {
    const items = get().items;
    const exists = items.some((item) => item.id === product.id);
    const nextItems = exists
      ? items.filter((item) => item.id !== product.id)
      : [...items, { id: product.id, slug: product.slug, name: product.name, image: product.images?.[0] }];

    set({ items: nextItems });
    saveWishlist(nextItems);
    return nextItems;
  },

  isInWishlist: (productId) => get().items.some((item) => item.id === productId),
  getCount: () => get().items.length,
}));
