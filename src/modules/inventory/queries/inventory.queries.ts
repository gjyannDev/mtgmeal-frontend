import {
  transformItemForm,
  transformItemTableData,
  transformMealReturnedData,
} from "@/modules/inventory/utils/inventory.utils";
import { mapMealCategoryToOptions } from "@/utils/select-options.utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type ItemFormValues,
  type ItemTableData,
  type MealCategoryReturnedData,
  type MealTableData,
  type PaginatedItemTableResponse,
  type PaginatedMealTableResponse,
} from "../inventory.schema";
import { inventoryService } from "../services/inventory.services";
import type {
  ItemTableFilterValue,
  MealCategoryOption,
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

export const useGetMealTableData = (filters: ItemTableFilterValue) => {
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
      rows: transformMealReturnedData(data.rows),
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
