import { useQuery } from "@tanstack/react-query";
import { getSalesTransactions } from "../services/sales.services";
import type {
  SalesTransactionsRawData,
  SalesTransactionTableData,
} from "../types/sales.types";
import { transformedSalesTransactionTableData } from "../utils/sales.utils";

export const useGetSalesTransactions = () => {
  return useQuery<
    SalesTransactionsRawData[],
    Error,
    SalesTransactionTableData[]
  >({
    queryKey: ["sale-transactions"],
    queryFn: getSalesTransactions,
    select: transformedSalesTransactionTableData,
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};
