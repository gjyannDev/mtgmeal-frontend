import type { SubscriptionValueType } from "@/modules/orders/types/orders.types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SubscriptionStore = {
  subscription: SubscriptionValueType | null;
  setSubscription: (selection: SubscriptionValueType) => void;
  clearSubscription: () => void;
};

export const useSubscriptionStore = create<SubscriptionStore>()(
  persist(
    (set) => ({
      subscription: null,
      setSubscription: (subscription) => set({ subscription }),
      clearSubscription: () => set({ subscription: null }),
    }),
    {
      name: "subscription-storage",
    }
  )
);
