import { apiClient } from "../../../app/api/api.client";
import type { CreateItemDto, ItemReturnedData, PaginatedTableResponse } from "../inventory.schema";
import type { ItemTableFilterValue } from "../types/inventory.types";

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

  getItemTableData = async ({
    pageIndex,
    pageSize,
  }: ItemTableFilterValue): Promise<PaginatedTableResponse> => {
    const params = new URLSearchParams();

    if (pageIndex !== undefined) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));

    return apiClient.get<PaginatedTableResponse>(
      `${this.itemBasepath}/get?${params.toString()}`
    );
  };
}

export const inventoryService = new InventoryService();
