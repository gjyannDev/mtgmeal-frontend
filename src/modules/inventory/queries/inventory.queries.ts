import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type ItemFormValues,
  type ItemTableData,
  type PaginatedTableResponse,
} from "../inventory.schema";
import { inventoryService } from "../services/inventory.services";
import type { ItemTableFilterValue } from "../types/inventory.types";
import {
  transformItemForm,
  transformItemTableData,
} from "../utils/inventory.utils";
import { inventoryKeys } from "./inventory.keys";

export const useCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-meal"],
    mutationFn: async (values: ItemFormValues) => {
      const payload = await transformItemForm(values);

      return inventoryService.createMealService(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.items.list(),
      });
    },
  });
};

export const useGetItemTableData = (filters: ItemTableFilterValue) => {
  return useQuery<
    PaginatedTableResponse,
    Error,
    { rows: ItemTableData[]; totalCount: number }
  >({
    queryKey: [inventoryKeys.items.tableList(filters)],
    queryFn: async () =>
      await inventoryService.getItemTableData({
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
