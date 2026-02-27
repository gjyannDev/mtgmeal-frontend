import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MealPlanSelection } from "../types/meal.plan.types";

type CheckoutSelectionState = {
  currentMealPlanSelection: MealPlanSelection[] | null;
  selectedCartItemIds: string[];
  setMealPlanSelection: (selection: MealPlanSelection[]) => void;
  setSelectedCartItemIds: (ids: string[]) => void;
  clearSelection: () => void;
};

export const useCheckoutSelectionStore = create(
  persist<CheckoutSelectionState>(
    (set) => ({
      currentMealPlanSelection: [],
      selectedCartItemIds: [],
      setMealPlanSelection: (data) => set({ currentMealPlanSelection: data }),
      setSelectedCartItemIds: (ids) => set({ selectedCartItemIds: ids }),
      clearSelection: () =>
        set({ currentMealPlanSelection: [], selectedCartItemIds: [] }),
    }),
    {
      name: "checkout-storage",
    },
  ),
);
