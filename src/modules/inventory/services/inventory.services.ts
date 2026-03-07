import { apiClient } from "@/app/api/api.client";
import type {
  CreateItemDto,
  CreateMealCategoryDto,
  CreateMealDto,
  CreateMealPlanMealDto,
  ItemReturnedData,
  MealCategoryReturnedData,
  MealOptionsReturnedData,
  MealPlanMealReturnedData,
  MealReturnedData,
  PaginatedItemTableResponse,
  PaginatedMealCategoryTableResponse,
  PaginatedMealTableResponse,
  StockAdjustmentDto,
  UpdateItemDto,
  UpdateMealCategoryDto,
  UpdateMealDto,
  UpdateMealPlanMealDto,
} from "@/modules/inventory/inventory.schema";
import type {
  ItemTableFilterValue,
  MealCategoryTableFilterValue,
  MealTableFilterValue,
} from "@/modules/inventory/types/inventory.types";
import {
  type StockAlertSummary,
  type StockAlertSummaryResponse,
  type PaginatedAlertStockTableResponse,
} from "@/modules/notifications/notification.schema";

export class InventoryService {
  private readonly itemBasepath = "/api/inventory/inventory-items";
  private readonly mealBasepath = "/api/inventory/inventory-meals";
  private readonly mealCategoryBasepath =
    "/api/inventory/inventory-meal-category";
  private readonly mealPlanMealBasepath =
    "/api/inventory/inventory-meal-plan-meals";

  createItemService = async (
    data: CreateItemDto,
  ): Promise<ItemReturnedData> => {
    return apiClient.post<ItemReturnedData>(
      `${this.itemBasepath}/create`,
      data,
    );
  };

  getItemTableDataService = async ({
    pageIndex,
    pageSize,
    itemName,
    itemCategory,
    stockStatus,
  }: ItemTableFilterValue): Promise<PaginatedItemTableResponse> => {
    const params = new URLSearchParams();

    if (pageIndex !== undefined) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));
    if (itemName) params.append("itemName", itemName);
    if (itemCategory) params.append("itemCategory", itemCategory);
    if (stockStatus) params.append("stockStatus", stockStatus);

    return apiClient.get<PaginatedItemTableResponse>(
      `${this.itemBasepath}/get?${params.toString()}`,
    );
  };

  updateItemService = async (
    id: string,
    data: UpdateItemDto,
  ): Promise<ItemReturnedData> => {
    return apiClient.patch<ItemReturnedData>(
      `${this.itemBasepath}/${id}/update`,
      data,
    );
  };

  deleteItemService = async (id: string): Promise<ItemReturnedData> => {
    return apiClient.patch<ItemReturnedData>(
      `${this.itemBasepath}/${id}/delete`,
    );
  };

  createMealService = async (
    data: CreateMealDto,
  ): Promise<MealReturnedData> => {
    return apiClient.post<MealReturnedData>(
      `${this.mealBasepath}/create`,
      data,
    );
  };

  getMealTableDataService = async ({
    pageIndex,
    pageSize,
  }: MealTableFilterValue): Promise<PaginatedMealTableResponse> => {
    const params = new URLSearchParams();

    if (pageIndex !== undefined) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));

    return apiClient.get<PaginatedMealTableResponse>(
      `${this.mealBasepath}/get?${params.toString()}`,
    );
  };

  updateMealService = async (
    id: string,
    data: UpdateMealDto,
  ): Promise<MealReturnedData> => {
    return apiClient.patch<MealReturnedData>(
      `${this.mealBasepath}/${id}/update`,
      data,
    );
  };

  deleteMealAndCascadeMacrosService = async (
    id: string,
  ): Promise<MealReturnedData> => {
    return apiClient.patch<MealReturnedData>(
      `${this.mealBasepath}/${id}/delete`,
    );
  };

  getAllMealCategoryOptionsService = async () => {
    return apiClient.get<MealCategoryReturnedData[]>(
      `${this.mealCategoryBasepath}/get-all`,
    );
  };

  assignMacrosMealPlanMealService = async (
    data: CreateMealPlanMealDto,
  ): Promise<MealPlanMealReturnedData> => {
    return apiClient.post<MealPlanMealReturnedData>(
      `${this.mealPlanMealBasepath}/assign-macros`,
      data,
    );
  };

  updateMacrosMealPlanMealService = async (
    id: string,
    data: UpdateMealPlanMealDto,
  ): Promise<MealPlanMealReturnedData> => {
    return apiClient.patch<MealPlanMealReturnedData>(
      `${this.mealPlanMealBasepath}/macro/${id}`,
      data,
    );
  };

  getItemOptionsService = async () => {
    return apiClient.get<ItemReturnedData[]>(
      `${this.itemBasepath}/get-options`,
    );
  };

  getItemByIdService = async (id: string) => {
    return apiClient.get<ItemReturnedData>(`${this.itemBasepath}/item/${id}`);
  };

  getMealPlanMacrosByIdService = async (id: string) => {
    return apiClient.get<MealPlanMealReturnedData>(
      `${this.mealPlanMealBasepath}/macro/${id}`,
    );
  };

  getAllMacrosPerMealIdService = async (mealId: string) => {
    return apiClient.get<MealPlanMealReturnedData[]>(
      `${this.mealPlanMealBasepath}/macros`,
      {
        params: { mealId },
      },
    );
  };

  getMealCategoryTableDataService = async ({
    pageIndex,
    pageSize,
  }: MealCategoryTableFilterValue): Promise<PaginatedMealCategoryTableResponse> => {
    const params = new URLSearchParams();
    if (pageIndex !== undefined) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));

    return apiClient.get<PaginatedMealCategoryTableResponse>(
      `${this.mealCategoryBasepath}/table?${params.toString()}`,
    );
  };

  createMealCategoryService = async (
    data: CreateMealCategoryDto,
  ): Promise<MealCategoryReturnedData> => {
    return apiClient.post<MealCategoryReturnedData>(
      `${this.mealCategoryBasepath}`,
      data,
    );
  };

  deleteMealCategoryService = async (
    id: string,
  ): Promise<MealCategoryReturnedData> => {
    return apiClient.delete<MealCategoryReturnedData>(
      `${this.mealCategoryBasepath}/${id}/delete`,
    );
  };

  updateMealCategoryService = async (
    id: string,
    data: UpdateMealCategoryDto,
  ): Promise<MealCategoryReturnedData> => {
    return apiClient.patch<MealCategoryReturnedData>(
      `${this.mealCategoryBasepath}/${id}`,
      data,
    );
  };

  getMealOptionsService = async (
    slot?: string,
  ): Promise<MealOptionsReturnedData[]> => {
    return apiClient.get<MealOptionsReturnedData[]>(
      `${this.mealBasepath}/get-options`,
      { params: slot ? { slot } : undefined },
    );
  };

  getStockAlertSummary = async (): Promise<StockAlertSummary> => {
    return apiClient.get<StockAlertSummaryResponse>(
      "/api/inventory/forecast/stock-summary",
    );
  };

  getStockAlertTable = async (
    pageIndex: number,
    pageSize: number,
  ): Promise<PaginatedAlertStockTableResponse> => {
    return apiClient.get<PaginatedAlertStockTableResponse>(
      "/api/inventory/forecast/stock-summary",
      {
        params: {
          includeItems: true,
          pageIndex,
          pageSize,
        },
      },
    );
  };

  adjustStockService = async (
    data: StockAdjustmentDto,
  ): Promise<{ updatedItem: ItemReturnedData }> => {
    return apiClient.post<{ updatedItem: ItemReturnedData }>(
      `${this.itemBasepath}/stock-adjustment`,
      data,
    );
  };

  downloadStockStatusReport = async (): Promise<void> => {
    const response = await fetch(
      `${apiClient.defaults.baseURL}/api/inventory/stock-status-report/download`,
      {
        method: "GET",
        credentials: "include",
      },
    );

    if (!response.ok) {
      throw new Error("Failed to download stock status report");
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `stock-status-report-${new Date().toISOString().split("T")[0]}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };
}

export const inventoryService = new InventoryService();
