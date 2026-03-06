import { apiClient } from "@/app/api/api.client";
import type {
  GeneratePurchaseRequestDto,
  PaginatedPurchaseRequestResponse,
  PurchaseRequestData,
  PurchaseRequestStatus,
  UpdatePurchaseRequestItemsDto,
} from "@/modules/inventory/purchase-request.schema";

const basePath = "/api/inventory/purchase-requests";

export class PurchaseRequestService {
  generatePurchaseRequest = async (
    data: GeneratePurchaseRequestDto,
  ): Promise<PurchaseRequestData> => {
    return apiClient.post<PurchaseRequestData>(`${basePath}/generate`, data);
  };

  getPurchaseRequests = async ({
    pageIndex = 0,
    pageSize = 10,
    status,
  }: {
    pageIndex?: number;
    pageSize?: number;
    status?: PurchaseRequestStatus;
  }): Promise<PaginatedPurchaseRequestResponse> => {
    const params = new URLSearchParams();
    params.append("pageIndex", String(pageIndex));
    params.append("pageSize", String(pageSize));
    if (status) params.append("status", status);

    return apiClient.get<PaginatedPurchaseRequestResponse>(
      `${basePath}?${params.toString()}`,
    );
  };

  getPurchaseRequestById = async (id: string): Promise<PurchaseRequestData> => {
    return apiClient.get<PurchaseRequestData>(`${basePath}/${id}`);
  };

  updateStatus = async (
    id: string,
    status: PurchaseRequestStatus,
  ): Promise<PurchaseRequestData> => {
    return apiClient.patch<PurchaseRequestData>(`${basePath}/${id}/status`, {
      status,
    });
  };

  updateDraftItems = async (
    id: string,
    data: UpdatePurchaseRequestItemsDto,
  ): Promise<PurchaseRequestData> => {
    return apiClient.patch<PurchaseRequestData>(
      `${basePath}/${id}/items`,
      data,
    );
  };
}

export const purchaseRequestService = new PurchaseRequestService();
