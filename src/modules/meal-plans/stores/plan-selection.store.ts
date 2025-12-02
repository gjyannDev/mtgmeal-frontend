import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MealPlanSelection } from "../types/meal-plan.category.types";

type CheckoutSelectionState = {
  currentMealPlanSelection: MealPlanSelection[] | null;
  setMealPlanSelection: (selection: MealPlanSelection[]) => void;
  clearSelection: () => void;
};

export const useCheckoutSelectionStore = create(
  persist<CheckoutSelectionState>(
    (set) => ({
      currentMealPlanSelection: [],
      setMealPlanSelection: (data) => set({ currentMealPlanSelection: data }),
      clearSelection: () => set({ currentMealPlanSelection: [] }),
    }),
    {
      name: "checkout-storage",
    }
  )
);
