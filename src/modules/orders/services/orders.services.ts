import type {
  DKVOrdersTableFilterValue,
  DKVOrdersTableResponse,
  GetCustomerSubscriptionReturnedRes,
  OrdersSubscriptionReturnedRes,
} from "../types/orders.types";
import { apiClient } from "@/app/api/api.client";

export class OrderService {
  private readonly orderBasePath = "/order";

  getDKVOrdersTableData = async ({
    kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  }: DKVOrdersTableFilterValue) => {
    const params = new URLSearchParams();

    if (kitchenDate) params.append("kitchenDate", kitchenDate);
    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);
    if (pageIndex) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));

    const res = await apiClient.get<DKVOrdersTableResponse>(
      `${this.orderBasePath}/get-orders?${params.toString()}`
    );

    // Return the entire response object so consumers (e.g., useQuery with select)
    // can access both `ordersData` and `aggregatedIngredientsData`.
    return res;
  };

  getAllCustomerSubscriptionService = (
    userId: string
  ): Promise<GetCustomerSubscriptionReturnedRes[]> => {
    return apiClient.get<GetCustomerSubscriptionReturnedRes[]>(
      `${this.orderBasePath}/get-subscriptions/${userId}/list`
    );
  };

  getOrderSubscriptionService = (
    subscriptionId: string
  ): Promise<OrdersSubscriptionReturnedRes[]> => {
    return apiClient.get<OrdersSubscriptionReturnedRes[]>(
      `${this.orderBasePath}/get-orders/${subscriptionId}/list`
    );
  };

  getAggregatedIngredientsTableData = async ({
    kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  }: DKVOrdersTableFilterValue) => {
    const params = new URLSearchParams();

    if (kitchenDate) params.append("kitchenDate", kitchenDate);
    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);
    if (pageIndex) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));

    const res = await apiClient.get<DKVOrdersTableResponse>(
      `${this.orderBasePath}/get-orders?${params.toString()}`
    );

    return res.aggregatedIngredientsData;
  };
}

export const orderService = new OrderService();
