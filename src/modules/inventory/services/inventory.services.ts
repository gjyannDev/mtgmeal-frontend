import { apiClient } from "../../../app/api/api.client";
import type { CreateItemDto, ItemReturnedData } from "../inventory.schema";

export class InventoryService {
  private readonly itemBasepath = "/inventory/inventory-items";

  createMealService = async (
    data: CreateItemDto
  ): Promise<ItemReturnedData> => {
    return apiClient.post<ItemReturnedData>(
      `${this.itemBasepath}/create`,
      data
    );
  };
}

export const inventoeryService = new InventoryService();
