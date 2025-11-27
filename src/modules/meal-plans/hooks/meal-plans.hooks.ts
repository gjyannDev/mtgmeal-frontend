  import { resolveImageUrl } from "@/lib/file.helper";
  import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
  import type { MealPlanCategoryFormValues } from "../meal-plans.schema";
  import {
    createMealPlanCategory,
    getAllMealPlanCategory,
  } from "../services/meal-plans.services";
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
          (category: { thumbnailImages: { url: string }[] }) => ({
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
