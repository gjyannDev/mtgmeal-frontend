import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: string;
  mealPlanId?: string;
  mealPlanName: string;
  optionLabel?: string;
  days: number;
  calories: number;
  mealsPerDay?: number;
  unitPrice: number;
  quantity?: number;
  imageUrl: string;
  deliveryWindow?: string; // AM | PM
  deliveryType?: string; // local_delivery | store_pickup
  label?: string;
  startDate?: string; // ISO date string
};

export type UserCartState = {
  cart: CartItem[];
  setCart: (item: CartItem) => void;
  removeCart: (id: string) => void;
  clearCart: () => void;
};

export const createUserCartStore = (userId: string) =>
  create<UserCartState>()(
    persist(
      (set) => ({
        cart: [],
        setCart: (item) =>
          set((state) => ({
            cart: [...state.cart, item],
          })),
        removeCart: (id) =>
          set((state) => ({
            cart: state.cart.filter((c) => c.id !== id),
          })),
        clearCart: () => set({ cart: [] }),
      }),
      {
        name: `cart-storage-${userId}`,
      }
    )
  );
