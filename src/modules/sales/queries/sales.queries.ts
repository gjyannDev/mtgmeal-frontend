import { useQuery } from "@tanstack/react-query";
import type {
  AnalyticsFilterParams,
  AnalyticsResponse,
  SalesTransactionsRawData,
  SalesTransactionTableData,
  SaleTransactionTableFilterValue,
} from "../types/sales.types";
import { salesKeys } from "./sales.keys";
import { saleService } from "@/modules/sales/services/sales.services";
import { transformedSalesTransactionTableData } from "@/modules/sales/utils/sales.utils";

export const useGetSalesAnalytics = (filters: AnalyticsFilterParams) => {
  return useQuery<AnalyticsResponse>({
    queryKey: salesKeys.analytics.filtered(filters),
    queryFn: () => saleService.getSalesAnalytics(filters),
    enabled: !!filters.period || (!!filters.startDate && !!filters.endDate),
  });
};

export const useGetSalesTransactions = ({
  transactionDate,
  paymentMethodUsed,
  pageIndex,
  pageSize,
}: SaleTransactionTableFilterValue) => {
  return useQuery<
    { rows: SalesTransactionsRawData[]; totalCount: number },
    Error,
    { rows: SalesTransactionTableData[]; totalCount: number }
  >({
    queryKey: [
      "sale-transactions",
      transactionDate,
      paymentMethodUsed,
      pageIndex,
      pageSize,
    ],
    queryFn: async () => {
      const response = await saleService.getSalesTransactions({
        transactionDate,
        paymentMethodUsed,
        pageIndex,
        pageSize,
      });

      return response;
    },
    select: (data) => ({
      rows: transformedSalesTransactionTableData(data.rows),
      totalCount: data.totalCount,
    }),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};
