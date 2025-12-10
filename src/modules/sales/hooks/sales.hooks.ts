import { useQuery } from "@tanstack/react-query";
import { getSalesTransactions } from "../services/sales.services";
import type {
  SalesTransactionsRawData,
  SalesTransactionTableData,
  SaleTransactiontableFilterValue,
} from "../types/sales.types";
import { transformedSalesTransactionTableData } from "../utils/sales.utils";

export const useGetSalesTransactions = ({
  transactionDate,
  paymentMethodUsed,
  pageIndex,
  pageSize,
}: SaleTransactiontableFilterValue) => {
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
      const response = await getSalesTransactions({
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
