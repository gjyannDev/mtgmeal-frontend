import type {
  CancellationRequestsFilterValue,
  CreateCancellationRequestDto,
  DeliveredOrdersFilterValue,
  DKVOrdersTableFilterValue,
  DKVOrdersTableResponse,
  GetCustomerSubscriptionReturnedRes,
  OnHoldOrderData,
  OnHoldOrdersFilterValue,
  OrdersSubscriptionReturnedRes,
  PaginatedCancellationRequestResponse,
  PaginatedDeliveredOrderResponse,
  PaginatedOnHoldOrderResponse,
  ProcessCancellationRequestDto,
  CancellationRequestData,
  DeliveredOrderData,
  WeeklySubscriptionCount,
} from "../types/orders.types";
import { apiClient } from "@/app/api/api.client";

export class OrderService {
  private readonly orderBasePath = "/api/order";
  private readonly adminBasePath = "/api/admin/orders";

  getDKVOrdersTableData = async ({
    kitchenDate,
    deliveryArea,
    deliveryWindow,
    customerNotes,
    pageIndex,
    pageSize,
  }: DKVOrdersTableFilterValue) => {
    const params = new URLSearchParams();

    if (kitchenDate) params.append("kitchenDate", kitchenDate);
    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);
    if (customerNotes) params.append("customerNotes", customerNotes);
    if (pageIndex) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));

    return apiClient.get<DKVOrdersTableResponse>(
      `${this.orderBasePath}/get-orders?${params.toString()}`,
    );
  };

  getAllCustomerSubscriptionService = (
    userId: string,
  ): Promise<GetCustomerSubscriptionReturnedRes[]> => {
    return apiClient.get<GetCustomerSubscriptionReturnedRes[]>(
      `${this.orderBasePath}/get-subscriptions/${userId}/list`,
    );
  };

  getOrderSubscriptionService = (
    subscriptionId: string,
  ): Promise<OrdersSubscriptionReturnedRes[]> => {
    return apiClient.get<OrdersSubscriptionReturnedRes[]>(
      `${this.orderBasePath}/get-orders/${subscriptionId}/list`,
    );
  };

  cancelSubscription = (subscriptionId: string) => {
    return apiClient.patch(
      `${this.orderBasePath}/subscriptions/${subscriptionId}/cancel`,
      {},
    );
  };

  // ============ Cancellation Request Services ============
  createCancellationRequest = (data: CreateCancellationRequestDto) => {
    return apiClient.post<{
      success: boolean;
      message: string;
      data: CancellationRequestData;
    }>(`${this.adminBasePath}/cancellation-requests`, data);
  };

  getCancellationRequests = async ({
    status,
    pageIndex,
    pageSize,
  }: CancellationRequestsFilterValue): Promise<PaginatedCancellationRequestResponse> => {
    const params = new URLSearchParams();

    if (status) params.append("status", status);
    params.append("pageIndex", String(pageIndex));
    params.append("pageSize", String(pageSize));

    return apiClient.get<PaginatedCancellationRequestResponse>(
      `${this.adminBasePath}/cancellation-requests?${params.toString()}`,
    );
  };

  getCancellationRequestById = (
    requestId: string,
  ): Promise<CancellationRequestData> => {
    return apiClient.get<CancellationRequestData>(
      `${this.adminBasePath}/cancellation-requests/${requestId}`,
    );
  };

  processCancellationRequest = (
    requestId: string,
    data: ProcessCancellationRequestDto,
  ) => {
    return apiClient.patch<{
      success: boolean;
      message: string;
      data: CancellationRequestData;
    }>(
      `${this.adminBasePath}/cancellation-requests/${requestId}/process`,
      data,
    );
  };

  // ============ Delivered Order Services ============
  getDeliveredOrders = async ({
    deliveryArea,
    deliveryWindow,
    startDate,
    endDate,
    pageIndex,
    pageSize,
  }: DeliveredOrdersFilterValue): Promise<PaginatedDeliveredOrderResponse> => {
    const params = new URLSearchParams();

    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    params.append("pageIndex", String(pageIndex));
    params.append("pageSize", String(pageSize));

    return apiClient.get<PaginatedDeliveredOrderResponse>(
      `${this.adminBasePath}/delivered-orders?${params.toString()}`,
    );
  };

  getDeliveredOrderById = (taskId: string): Promise<DeliveredOrderData> => {
    return apiClient.get<DeliveredOrderData>(
      `${this.adminBasePath}/delivered-orders/${taskId}`,
    );
  };

  getWeeklySubscriptionCounts = (): Promise<WeeklySubscriptionCount[]> => {
    return apiClient.get<WeeklySubscriptionCount[]>(
      `${this.orderBasePath}/subscriptions/weekly-counts`,
    );
  };

  // ============ Bulk Order Status Services ============
  bulkUpdateOrderStatus = (data: {
    orderIds: string[];
    orderStatus: "in_kitchen" | "prepared";
  }) => {
    return apiClient.patch(`${this.adminBasePath}/orders/bulk-status`, data);
  };

  bulkUpdateOrderStatusByFilter = (data: {
    kitchenDate: string;
    deliveryArea?: string;
    deliveryWindow?: string;
    customerNotes?: "with_notes" | "without_notes";
    orderStatus: "in_kitchen" | "prepared";
  }) => {
    return apiClient.patch(
      `${this.adminBasePath}/orders/bulk-status/by-filter`,
      data,
    );
  };

  // ============ Allergy Report Services ============
  downloadAllergyReport = async (params: {
    kitchenDate: string;
    deliveryArea?: string;
    deliveryWindow?: string;
  }): Promise<Blob> => {
    const searchParams = new URLSearchParams();
    searchParams.append("kitchenDate", params.kitchenDate);
    if (params.deliveryArea)
      searchParams.append("deliveryArea", params.deliveryArea);
    if (params.deliveryWindow)
      searchParams.append("deliveryWindow", params.deliveryWindow);

    return apiClient.downloadBlob(
      `${this.adminBasePath}/allergy-report/download?${searchParams.toString()}`,
    );
  };

  // ============ On-Hold Order Services ============
  getOnHoldOrders = async ({
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  }: OnHoldOrdersFilterValue): Promise<PaginatedOnHoldOrderResponse> => {
    const params = new URLSearchParams();

    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);
    params.append("pageIndex", String(pageIndex));
    params.append("pageSize", String(pageSize));

    return apiClient.get<PaginatedOnHoldOrderResponse>(
      `${this.adminBasePath}/on-hold-orders?${params.toString()}`,
    );
  };

  getOnHoldOrderById = (taskId: string): Promise<OnHoldOrderData> => {
    return apiClient.get<OnHoldOrderData>(
      `${this.adminBasePath}/on-hold-orders/${taskId}`,
    );
  };

  cancelOnHoldTask = (taskId: string, data?: { adminNotes?: string }) => {
    return apiClient.post(
      `${this.adminBasePath}/on-hold-orders/${taskId}/cancel`,
      data || {},
    );
  };
}

export const orderService = new OrderService();
