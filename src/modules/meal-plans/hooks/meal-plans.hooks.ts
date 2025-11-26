import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { MealPlanCategoryFormValues } from "../meal-plans.schema";
import { createMealPlanCategory } from "../services/meal-plans.services";
import { transformMealPlanCategoryForm } from "../utils/meal-plan.utils";

export const useCreateMealPlanCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values: MealPlanCategoryFormValues) => {
      const payload = await transformMealPlanCategoryForm(values);
      console.log("payload: ", payload)
      return createMealPlanCategory(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meal-plan-categories"] });
    },
  });
};
