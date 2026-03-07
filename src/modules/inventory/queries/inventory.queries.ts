import {
  transCreateformItemFormToItemDTO,
  transformCreateMealCategoryFormData,
  transformCreateMealFormData,
  transformCreateMealPlanMealPayloads,
  transformItemReturnedToItem,
  transformItemTableData,
  transformMealCategoryTableReturnedData,
  transformMealTableReturnedData,
  transformUpdateMealCategoryFormData,
  transformUpdateMealFormData,
  transformUpdateMealPlanMealPayloads,
  transUpdateItemFormToItemDTO,
} from "@/modules/inventory/utils/inventory.transformer";
import {
  mapItemOptions,
  mapMealCategoryToOptions,
  mapMealOptions,
} from "@/utils/select-options.utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type ItemFormValues,
  type ItemReturnedData,
  type ItemTableData,
  type MealCategoryFormValues,
  type MealCategoryReturnedData,
  type MealCategoryTableData,
  type MealFormValues,
  type MealOptionsReturnedData,
  type MealPlanMealFormValues,
  type MealPlanMealReturnedData,
  type MealTableData,
  type PaginatedItemTableResponse,
  type PaginatedMealCategoryTableResponse,
  type PaginatedMealTableResponse,
  type StockAdjustmentFormValues,
} from "../inventory.schema";
import { inventoryService } from "../services/inventory.services";
import type {
  Item,
  ItemOption,
  ItemTableFilterValue,
  MealCategoryTableFilterValue,
  MealTableFilterValue,
  SelectOption,
  UpdateItemMutationParams,
  UpdateMacrosMutationParams,
  UpdateMealCategoryMutationParams,
  UpdateMealMutationParams,
} from "../types/inventory.types";
import { inventoryKeys } from "./inventory.keys";
import { stockAlertKeys } from "@/modules/inventory/queries/stock.alert.keys";

export const useCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-item"],
    mutationFn: async (values: ItemFormValues) => {
      const payload = await transCreateformItemFormToItemDTO(values);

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
        itemName: filters.itemName,
        itemCategory: filters.itemCategory,
        stockStatus: filters.stockStatus,
      }),
    select: (data) => ({
      rows: transformItemTableData(data.rows),
      totalCount: data.totalCount,
    }),
    staleTime: 1000 * 60 * 3,
  });
};

export const useUpdateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-item"],
    mutationFn: async ({ id, values }: UpdateItemMutationParams) => {
      const payload = await transUpdateItemFormToItemDTO(values);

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
    mutationKey: ["create-meal"],
    mutationFn: async (values: MealFormValues) => {
      const payload = await transformCreateMealFormData(values);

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
  });
};

export const useGetAllMealCategoryOptions = () => {
  return useQuery<MealCategoryReturnedData[], Error, SelectOption[]>({
    queryKey: inventoryKeys.mealCategories.lists(),
    queryFn: inventoryService.getAllMealCategoryOptionsService,
    select: (data) => mapMealCategoryToOptions(data),
    staleTime: 1000 * 60 * 3,
  });
};

export const useAssignMacrosMealPlanMeal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["assign-macros"],
    mutationFn: async (data: MealPlanMealFormValues) => {
      const payloads = transformCreateMealPlanMealPayloads(data);
      await Promise.all(
        payloads.map((p) =>
          inventoryService.assignMacrosMealPlanMealService(p),
        ),
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.mealPlanMeal.all(),
      });
      if (variables?.mealId) {
        queryClient.invalidateQueries({
          queryKey: inventoryKeys.mealPlanMeal.detail(variables.mealId),
        });
      }
    },
  });
};

export const useUpdateMacrosMealPlanMeal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-macros"],
    mutationFn: async ({ id, values }: UpdateMacrosMutationParams) => {
      const payload = transformUpdateMealPlanMealPayloads(values);

      return inventoryService.updateMacrosMealPlanMealService(id, payload);
    },
    onSuccess: (_, { values }) => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.mealPlanMeal.detail(values.mealId),
      });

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
  });
};

export const useGetItemById = (id: string) => {
  return useQuery<ItemReturnedData, Error, Item>({
    queryKey: inventoryKeys.items.detail(id),
    queryFn: () => inventoryService.getItemByIdService(id),
    select: (payload) => transformItemReturnedToItem(payload),
    enabled: !!id,
    staleTime: 1000 * 60 * 3,
  });
};

export const useGetItemDetailById = (id: string) => {
  return useQuery<ItemReturnedData>({
    queryKey: [...inventoryKeys.items.detail(id), "full"],
    queryFn: () => inventoryService.getItemByIdService(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 3,
  });
};

export const useGetMealPlanMacrosById = (id: string) => {
  return useQuery<MealPlanMealReturnedData, Error>({
    queryKey: inventoryKeys.mealPlanMeal.detail(id),
    queryFn: () => inventoryService.getMealPlanMacrosByIdService(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 3,
  });
};

export const useUpdateMeal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-meal"],
    mutationFn: async ({ id, values }: UpdateMealMutationParams) => {
      const payload = await transformUpdateMealFormData(values);

      return inventoryService.updateMealService(id, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.meals.all(),
      });
    },
  });
};

export const useGetAllMacrosPerMealId = (mealId: string) => {
  return useQuery<MealPlanMealReturnedData[], Error>({
    queryKey: inventoryKeys.mealPlanMeal.detail(mealId),
    queryFn: () => inventoryService.getAllMacrosPerMealIdService(mealId),
    enabled: !!mealId,
    staleTime: 1000 * 60 * 3,
  });
};

export const useDeleteMealAndCascadeMacros = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-meal-cascade"],
    mutationFn: (id: string) =>
      inventoryService.deleteMealAndCascadeMacrosService(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.mealPlanMeal.detail(id),
      });
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.mealPlanMeal.all(),
      });
      queryClient.invalidateQueries({ queryKey: inventoryKeys.meals.all() });
    },
  });
};

export const useGetTableMealCategoryData = (
  filters: MealCategoryTableFilterValue,
) => {
  return useQuery<
    PaginatedMealCategoryTableResponse,
    Error,
    { rows: MealCategoryTableData[]; totalCount: number }
  >({
    queryKey: inventoryKeys.mealCategories.tableList(filters),
    queryFn: async () =>
      await inventoryService.getMealCategoryTableDataService({
        pageIndex: filters.pageIndex,
        pageSize: filters.pageSize,
      }),
    select: (data) => ({
      rows: transformMealCategoryTableReturnedData(data.rows),
      totalCount: data.totalCount,
    }),
    staleTime: 1000 * 60 * 3,
  });
};

export const useCreateMealCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-meal-category"],
    mutationFn: async (values: MealCategoryFormValues) => {
      const payload = await transformCreateMealCategoryFormData(values);

      return inventoryService.createMealCategoryService(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.mealCategories.all(),
      });
    },
  });
};

export const useDeleteMealCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-meal-category"],
    mutationFn: async (id: string) =>
      inventoryService.deleteMealCategoryService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.mealCategories.all(),
      });
    },
  });
};

export const useUpdateMealCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-meal-category"],
    mutationFn: async ({ id, values }: UpdateMealCategoryMutationParams) => {
      const payload = await transformUpdateMealCategoryFormData(values);

      return inventoryService.updateMealCategoryService(id, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.mealCategories.all(),
      });
    },
  });
};

export const useGetMealOptions = (slot?: string) => {
  return useQuery<MealOptionsReturnedData[], Error, SelectOption[]>({
    queryKey: inventoryKeys.meals.list(slot ? { slot } : undefined),
    queryFn: () => inventoryService.getMealOptionsService(slot),
    select: (data) => mapMealOptions(data),
    staleTime: 1000 * 60 * 3,
    enabled: !!slot,
  });
};

export const useStockAlertSummary = () => {
  return useQuery({
    queryKey: stockAlertKeys.summary(),
    queryFn: inventoryService.getStockAlertSummary,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useStockAlertTable = (pageIndex: number, pageSize: number) => {
  return useQuery({
    queryKey: stockAlertKeys.table(pageIndex, pageSize),
    queryFn: async () =>
      inventoryService.getStockAlertTable(pageIndex, pageSize),
    staleTime: 1 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
    placeholderData: (prev) => prev,
  });
};

export const useAdjustStock = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["adjust-stock"],
    mutationFn: async (values: StockAdjustmentFormValues) => {
      return inventoryService.adjustStockService(values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.items.all(),
      });
    },
  });
};

export const useDownloadStockStatusReport = () => {
  return useMutation({
    mutationKey: ["download-stock-status-report"],
    mutationFn: () => inventoryService.downloadStockStatusReport(),
  });
};
