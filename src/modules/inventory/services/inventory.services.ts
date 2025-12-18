import { apiClient } from "@/app/api/api.client";
import type {
  CreateItemDto,
  ItemReturnedData,
  PaginatedTableResponse,
  UpdateItemDto,
} from "@/modules/inventory/inventory.schema";
import type { ItemTableFilterValue } from "@/modules/inventory/types/inventory.types";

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

  getItemTableDataService = async ({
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

  updateItemService = async (
    id: string,
    data: UpdateItemDto
  ): Promise<ItemReturnedData> => {
    return apiClient.patch<ItemReturnedData>(
      `${this.itemBasepath}/${id}/update`,
      data
    );
  };

  deleteItemService = async (id: string): Promise<ItemReturnedData> => {
    return apiClient.patch<ItemReturnedData>(
      `${this.itemBasepath}/${id}/delete`
    );
  };
}

export const inventoryService = new InventoryService();
