import { apiClient } from "@/app/api/api.client";
import type {
  CreateCustomerFeedbackPayload,
  CustomerFeedback,
  CustomerFeedbackListResponse,
  CustomerStats,
  GetAllFeedbacksParams,
  UpdateFeedbackStatusPayload,
} from "../types/customer-feedback.types";

export class CustomerFeedbackService {
  private readonly basePath = "/api/customer-feedback";

  getAllFeedbacks = async (
    params?: GetAllFeedbacksParams,
  ): Promise<CustomerFeedbackListResponse> => {
    const queryParams = new URLSearchParams();

    if (params?.status) queryParams.append("status", params.status);
    if (params?.category) queryParams.append("category", params.category);
    if (params?.pageIndex !== undefined)
      queryParams.append("pageIndex", String(params.pageIndex));
    if (params?.pageSize)
      queryParams.append("pageSize", String(params.pageSize));

    const queryString = queryParams.toString();
    const url = queryString ? `${this.basePath}?${queryString}` : this.basePath;

    return apiClient.get<CustomerFeedbackListResponse>(url);
  };

  getFeedbackById = async (id: string): Promise<CustomerFeedback> => {
    return apiClient.get<CustomerFeedback>(`${this.basePath}/${id}`);
  };

  createFeedback = async (
    payload: CreateCustomerFeedbackPayload,
  ): Promise<CustomerFeedback> => {
    return apiClient.post<CustomerFeedback>(this.basePath, payload);
  };

  updateFeedbackStatus = async (
    id: string,
    payload: UpdateFeedbackStatusPayload,
  ): Promise<CustomerFeedback> => {
    return apiClient.patch<CustomerFeedback, UpdateFeedbackStatusPayload>(
      `${this.basePath}/${id}/status`,
      payload,
    );
  };

  getCustomerStats = async (): Promise<CustomerStats> => {
    return apiClient.get<CustomerStats>(`${this.basePath}/stats`);
  };
}

export const customerFeedbackService = new CustomerFeedbackService();
