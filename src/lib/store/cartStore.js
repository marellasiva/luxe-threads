// LUXE THREADS — Cart Store (Zustand)
import { create } from 'zustand';

// We handle persistence manually to avoid SSR hydration issues
const getStoredCart = () => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('luxe-cart');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('luxe-cart', JSON.stringify(items));
  } catch {
    // localStorage unavailable
  }
};

export const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,
  isHydrated: false,

  // Hydrate from localStorage (call from useEffect)
  hydrate: () => {
    const stored = getStoredCart();
    set({ items: stored, isHydrated: true });
  },

  // Open/Close cart drawer
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

  // Add item to cart
  addItem: (product, selectedSize, selectedColor, quantity = 1) => {
    const items = get().items;
    const existingIndex = items.findIndex(
      (item) =>
        item.productId === product.id &&
        item.size === selectedSize &&
        item.color === selectedColor.name
    );

    let newItems;
    if (existingIndex > -1) {
      newItems = items.map((item, index) =>
        index === existingIndex
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      const discountedPrice = product.discountPercent > 0
        ? Math.round(product.basePrice * (1 - product.discountPercent / 100))
        : product.basePrice;

      newItems = [
        ...items,
        {
          id: `${product.id}-${selectedSize}-${selectedColor.name}`,
          productId: product.id,
          name: product.name,
          slug: product.slug,
          image: product.images[0],
          price: discountedPrice,
          originalPrice: product.basePrice,
          size: selectedSize,
          color: selectedColor.name,
          colorHex: selectedColor.hex,
          quantity,
        },
      ];
    }

    set({ items: newItems, isOpen: true });
    saveCart(newItems);
  },

  // Remove item from cart
  removeItem: (itemId) => {
    const newItems = get().items.filter((item) => item.id !== itemId);
    set({ items: newItems });
    saveCart(newItems);
  },

  // Update item quantity
  updateQuantity: (itemId, quantity) => {
    if (quantity < 1) return;
    const newItems = get().items.map((item) =>
      item.id === itemId ? { ...item, quantity } : item
    );
    set({ items: newItems });
    saveCart(newItems);
  },

  // Clear cart
  clearCart: () => {
    set({ items: [] });
    saveCart([]);
  },

  // Computed values
  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getSubtotal: () => {
    return get().items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  },

  getShippingCost: () => {
    const subtotal = get().getSubtotal();
    return subtotal === 0 || subtotal >= 999 ? 0 : 99;
  },

  getTotal: () => {
    return get().getSubtotal() + get().getShippingCost();
  },

  getFreeShippingProgress: () => {
    const subtotal = get().getSubtotal();
    return Math.min((subtotal / 999) * 100, 100);
  },

  getFreeShippingRemaining: () => {
    const subtotal = get().getSubtotal();
    return Math.max(999 - subtotal, 0);
  },
}));
