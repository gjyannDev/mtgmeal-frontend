import {
  transformItemForm,
  transformItemReturnedToItem,
  transformItemTableData,
  transformMealFormData,
  transformMealPlanMealPayloads,
  transformMealTableReturnedData,
} from "@/modules/inventory/utils/inventory.utils";
import {
  mapItemOptions,
  mapMealCategoryToOptions,
} from "@/utils/select-options.utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type ItemFormValues,
  type ItemReturnedData,
  type ItemTableData,
  type MealCategoryReturnedData,
  type MealFormValues,
  type MealPlanMealFormValues,
  type MealPlanMealReturnedData,
  type MealPlanMealValueType,
  type MealTableData,
  type PaginatedItemTableResponse,
  type PaginatedMealTableResponse,
} from "../inventory.schema";
import { inventoryService } from "../services/inventory.services";
import type {
  Item,
  ItemOption,
  ItemTableFilterValue,
  MealCategoryOption,
  MealTableFilterValue,
  UpdateItemMutationParams,
} from "../types/inventory.types";
import { inventoryKeys } from "./inventory.keys";

export const useCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-meal"],
    mutationFn: async (values: ItemFormValues) => {
      const payload = await transformItemForm(values);

      return inventoryService.createItemService(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.items.all(),
      });
    },
  });
};

export const useGetItemTableData = (filters: ItemTableFilterValue) => {
  return useQuery<
    PaginatedItemTableResponse,
    Error,
    { rows: ItemTableData[]; totalCount: number }
  >({
    queryKey: inventoryKeys.items.tableList(filters),
    queryFn: async () =>
      await inventoryService.getItemTableDataService({
        pageIndex: filters.pageIndex,
        pageSize: filters.pageSize,
      }),
    select: (data) => ({
      rows: transformItemTableData(data.rows),
      totalCount: data.totalCount,
    }),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};

export const useUpdateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-item"],
    mutationFn: async ({ id, values }: UpdateItemMutationParams) => {
      const payload = await transformItemForm(values);

      return inventoryService.updateItemService(id, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.items.all(),
      });
    },
  });
};

export const useDeleteItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-item"],
    mutationFn: async (id: string) => inventoryService.deleteItemService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.items.all(),
      });
    },
  });
};

export const useCreateMeal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-item"],
    mutationFn: async (values: MealFormValues) => {
      const payload = await transformMealFormData(values);

      return inventoryService.createMealService(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.meals.all(),
      });
    },
  });
};

export const useGetMealTableData = (filters: MealTableFilterValue) => {
  return useQuery<
    PaginatedMealTableResponse,
    Error,
    { rows: MealTableData[]; totalCount: number }
  >({
    queryKey: inventoryKeys.meals.tableList(filters),
    queryFn: async () =>
      await inventoryService.getMealTableDataService({
        pageIndex: filters.pageIndex,
        pageSize: filters.pageSize,
      }),
    select: (data) => ({
      rows: transformMealTableReturnedData(data.rows),
      totalCount: data.totalCount,
    }),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};

export const useGetAllMealCategoryOptions = () => {
  return useQuery<MealCategoryReturnedData[], Error, MealCategoryOption[]>({
    queryKey: inventoryKeys.mealCategories.lists(),
    queryFn: inventoryService.getAllMealCategoryOptionsService,
    select: (data) => mapMealCategoryToOptions(data),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};

export const useAssignMacrosMealPlanMeal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["assign-macros"],
    mutationFn: async (data: MealPlanMealFormValues) => {
      const payloads = transformMealPlanMealPayloads(data);

      await Promise.all(
        payloads.map((payload) =>
          inventoryService.assignMacrosMealPlanMealService(payload)
        )
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.mealPlanMeal.all(),
      });
    },
  });
};

export const useGetItemOptions = () => {
  return useQuery<ItemReturnedData[], Error, ItemOption[]>({
    queryKey: inventoryKeys.items.lists(),
    queryFn: inventoryService.getItemOptionsService,
    select: (data) => mapItemOptions(data),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};

export const useGetItemById = (id: string) => {
  return useQuery<ItemReturnedData, Error, Item>({
    queryKey: inventoryKeys.items.detail(id),
    queryFn: () => inventoryService.getItemByIdService(id),
    select: (payload) => transformItemReturnedToItem(payload),
    enabled: !!id,
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};

export const useGetMealPlanMacrosById = (id: string) => {
  return useQuery<MealPlanMealReturnedData, Error, MealPlanMealValueType>({
    queryKey: inventoryKeys.mealPlanMeal.detail(id),
    queryFn: () => inventoryService.getMealPlanMacrosById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};
