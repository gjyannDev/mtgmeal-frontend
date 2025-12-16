import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ItemFormValues } from "../inventory.schema";
import { inventoeryService } from "../services/inventory.services";
import { transformItemForm } from "../utils/inventory.utils";
import { inventoryKeys } from "./inventory.keys";

export const useCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-meal"],
    mutationFn: async (values: ItemFormValues) => {
      const payload = await transformItemForm(values);

      return inventoeryService.createMealService(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: inventoryKeys.items.list(),
      });
    },
  });
};
