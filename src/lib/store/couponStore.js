import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { coupons as initialCoupons } from '@/data/coupons';

export const useCouponStore = create(
  persist(
    (set, get) => ({
      coupons: initialCoupons,
      isHydrated: false,

      hydrate: () => {
        const state = get();
        if (!state.isHydrated) {
          if (!state.coupons || state.coupons.length === 0) {
            set({ coupons: initialCoupons, isHydrated: true });
          } else {
            set({ isHydrated: true });
          }
        }
      },

      addCoupon: (coupon) => {
        const id = 'c' + Date.now().toString(36);
        const newCoupon = { ...coupon, id, active: true };
        set((state) => ({ coupons: [newCoupon, ...state.coupons] }));
        return newCoupon;
      },

      updateCoupon: (id, updates) => {
        set((state) => ({
          coupons: state.coupons.map((coupon) => (coupon.id === id ? { ...coupon, ...updates } : coupon)),
        }));
      },

      deleteCoupon: (id) => {
        set((state) => ({ coupons: state.coupons.filter((coupon) => coupon.id !== id) }));
      },

      getCouponByCode: (code) => {
        return get().coupons.find((coupon) => coupon.code.toUpperCase() === code.toUpperCase());
      },
    }),
    {
      name: 'luxe-threads-coupons',
      skipHydration: true,
    }
  )
);
