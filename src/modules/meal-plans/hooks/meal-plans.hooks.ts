import { resolveImageUrl } from "@/lib/file.helper";
import type { UseQueryResult } from "@tanstack/react-query";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  MealPlanCategoryFormValues,
  MealPlanCategoryReturnedData,
} from "../meal-plans.schema";
import {
  createMealPlanCategory,
  getAllMealPlanCategory,
  getMealPlanCategoryById,
} from "../services/meal-plans.services";
import type { TransformedDataThumbnails } from "../types/meal-plan.category.types";
import { transformMealPlanCategoryForm } from "../utils/meal-plan.utils";

export const useCreateMealPlanCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values: MealPlanCategoryFormValues) => {
      const payload = await transformMealPlanCategoryForm(values);
      return createMealPlanCategory(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meal-plan-categories"] });
    },
  });
};

export const useGetAllMealPlanCategory = () => {
  return useQuery({
    queryKey: ["meal-plan-categories"],
    queryFn: getAllMealPlanCategory,
    select: (response) => {
      const transformedData = response.map(
        (category: TransformedDataThumbnails) => ({
          ...category,
          thumbnailImages: category.thumbnailImages.map(
            (img: { url: string }) => ({
              ...img,
              url: resolveImageUrl(img.url),
            })
          ),
        })
      );

      return transformedData;
    },
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};

export const useGetAllMealPlanCategoryById = (
  id: string
): UseQueryResult<MealPlanCategoryReturnedData, Error> => {
  return useQuery({
    queryKey: ["meal-plan-category", id],
    queryFn: async () => getMealPlanCategoryById(id),
    select: (response) => {
      const transformedData: MealPlanCategoryReturnedData = {
        ...response,
        thumbnailImages: response.thumbnailImages.map(
          (img: { url: string }) => ({
            ...img,
            url: resolveImageUrl(img.url),
          })
        ),
      };

      return transformedData;
    },
  });
};
