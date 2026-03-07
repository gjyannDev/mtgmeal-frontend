import { apiClient } from "@/app/api/api.client";
import type { AuthUser } from "@/modules/user/types/user.types";
import type { SubscriptionsWithUserResponse } from "@/modules/orders/types/orders.types";

export interface CustomerListResponse {
  customers: AuthUser[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface GetAllCustomersParams {
  page?: number;
  limit?: number;
  search?: string;
  mealPlanName?: string;
  subscriptionStatus?: string;
}

export class UserService {
  private readonly userBasePath = "/api/user";
  private readonly ordersBasePath = "/api/order";

  getUser = async (): Promise<AuthUser> => {
    return apiClient.get<AuthUser>(`${this.userBasePath}`);
  };

  getAllCustomers = async (
    params?: GetAllCustomersParams,
  ): Promise<SubscriptionsWithUserResponse> => {
    const queryParams = new URLSearchParams();

    if (params?.page) queryParams.append("page", String(params.page));
    if (params?.limit) queryParams.append("limit", String(params.limit));
    if (params?.search) queryParams.append("search", params.search);
    if (params?.mealPlanName)
      queryParams.append("mealPlanName", params.mealPlanName);
    if (params?.subscriptionStatus)
      queryParams.append("subscriptionStatus", params.subscriptionStatus);

    const queryString = queryParams.toString();
    const url = queryString
      ? `${this.ordersBasePath}/subscriptions?${queryString}`
      : `${this.ordersBasePath}/subscriptions`;

    return apiClient.get<SubscriptionsWithUserResponse>(url);
  };
}

export const userService = new UserService();
