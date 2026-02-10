import type {
  AnalyticsFilterParams,
  AnalyticsResponse,
  SaleTransactionTableFilterValue,
  SalesTransactionsRawData,
} from "../types/sales.types";
import { apiClient } from "@/app/api/api.client";

export class SalesService {
  private readonly salesPath = "/api/sales";

  getSalesAnalytics = async ({
    period,
    startDate,
    endDate,
    limit,
  }: AnalyticsFilterParams): Promise<AnalyticsResponse> => {
    const params = new URLSearchParams();

    if (period) params.append("period", period);
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    if (limit) params.append("limit", String(limit));

    return apiClient.get<AnalyticsResponse>(
      `${this.salesPath}/analytics?${params.toString()}`,
    );
  };

  getSalesTransactions = async ({
    transactionDate,
    paymentMethodUsed,
    pageIndex,
    pageSize,
  }: SaleTransactionTableFilterValue) => {
    const params = new URLSearchParams();

    if (transactionDate) params.append("transactionDate", transactionDate);
    if (paymentMethodUsed)
      params.append("paymentMethodUsed", paymentMethodUsed);
    if (pageIndex !== undefined) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));

    return apiClient.get<{
      rows: SalesTransactionsRawData[];
      totalCount: number;
    }>(`${this.salesPath}/transactions?${params.toString()}`);
  };
}

export const saleService = new SalesService();
