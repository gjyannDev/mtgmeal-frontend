import { resolveImageUrl } from "@/lib/file.helper";
import { mealPlanKeys } from "@/modules/meal-plans/queries/meal.plan.keys";
import { mealPlanService } from "@/modules/meal-plans/services/meal.plan.services";
import type { UseQueryResult } from "@tanstack/react-query";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  MealPlanCategoryFormValues,
  MealPlanCategoryOptionsReturnedData,
  MealPlanCategoryReturnedData,
  PaginatedWeeklyMenuResponse,
  WeeklyMenuTableData,
} from "../meal-plans.schema";
import {
  transformMealPlanCategoryForm,
  transFormWeeklyMenuTableData,
} from "../utils/meal.plan.utils";
import type { WeeklyMenuTableFilterValue } from "@/modules/meal-plans/types/meal.plan.types";

export const useCreateMealPlanCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values: MealPlanCategoryFormValues) => {
      const payload = await transformMealPlanCategoryForm(values);
      return await mealPlanService.createMealPlanCategory(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: mealPlanKeys.mealPlanCategory.lists(),
      });
    },
  });
};

export const useGetAllMealPlanCategory = () => {
  return useQuery({
    queryKey: mealPlanKeys.mealPlanCategory.list(),
    queryFn: () => mealPlanService.getAllMealPlanCategory(),
    select: (response) =>
      response.map((category: MealPlanCategoryReturnedData) => ({
        ...category,
        thumbnailImages: category.thumbnailImages.map((img) => ({
          ...img,
          url: resolveImageUrl(img.url),
        })),
      })),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};

export const useGetAllMealPlanCategoryById = (
  id: string
): UseQueryResult<MealPlanCategoryReturnedData, Error> => {
  return useQuery({
    queryKey: mealPlanKeys.mealPlanCategory.detail(id),
    enabled: Boolean(id),
    queryFn: async () => {
      const data = await mealPlanService.getMealPlanCategoryById(id);

      // Guard against undefined responses to satisfy react-query invariants.
      if (!data) throw new Error("Meal plan category not found.");

      return data;
    },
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

export const useGetAllMealPlanCategoryOptions = () => {
  return useQuery<MealPlanCategoryOptionsReturnedData, Error>({
    queryKey: mealPlanKeys.mealPlanCategory.lists(),
    queryFn: mealPlanService.getAllMealPlanCategoryOptions,
    staleTime: 1000 * 60 * 3,
  });
};

export const useCreateWeeklyMenu = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-weekly-menu"],
    mutationFn: mealPlanService.createWeeklyMenuService,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: mealPlanKeys.weeklyMenu.all(),
      });
    },
  });
};

export const useGetWeeklyMenuTableData = (
  filters: WeeklyMenuTableFilterValue
) => {
  return useQuery<
    PaginatedWeeklyMenuResponse,
    Error,
    { rows: WeeklyMenuTableData[]; totalCount: number }
  >({
    queryKey: mealPlanKeys.weeklyMenu.tableList(filters),
    queryFn: async () =>
      await mealPlanService.getWeeklyMenuTableDataService({
        pageIndex: filters.pageIndex,
        pageSize: filters.pageSize,
      }),
    select: (data) => ({
      rows: transFormWeeklyMenuTableData(data.rows),
      totalCount: data.totalCount,
    }),
  });
};
