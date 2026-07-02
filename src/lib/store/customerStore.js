import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { customers as initialCustomers } from '@/data/customers';

export const useCustomerStore = create(
  persist(
    (set, get) => ({
      customers: initialCustomers,
      isHydrated: false,

      hydrate: () => {
        const state = get();
        if (!state.isHydrated) {
          if (!state.customers || state.customers.length === 0) {
            set({ customers: initialCustomers, isHydrated: true });
          } else {
            set({ isHydrated: true });
          }
        }
      },

      addCustomer: (customer) => {
        const id = 'u' + Date.now().toString(36);
        const newCustomer = { ...customer, id, joinedAt: new Date().toISOString() };
        set((state) => ({ customers: [newCustomer, ...state.customers] }));
        return newCustomer;
      },

      updateCustomer: (id, updates) => {
        set((state) => ({
          customers: state.customers.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        }));
      },

      deleteCustomer: (id) => {
        set((state) => ({ customers: state.customers.filter((c) => c.id !== id) }));
      },

      getCustomerById: (id) => get().customers.find((c) => c.id === id),
    }),
    {
      name: 'luxe-threads-customers',
      skipHydration: true,
    }
  )
);
