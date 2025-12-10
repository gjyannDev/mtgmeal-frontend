import api from "@/app/config/axios.client";
import type { SaleTransactiontableFilterValue } from "../types/sales.types";

export const getSalesTransactions = async ({
  transactionDate,
  paymentMethodUsed,
  pageIndex,
  pageSize,
}: SaleTransactiontableFilterValue) => {
  const params = new URLSearchParams();

  if (transactionDate) params.append("transactionDate", transactionDate);
  if (paymentMethodUsed) params.append("paymentMethodUsed", paymentMethodUsed);
  if (pageIndex) params.append("pageIndex", String(pageIndex));
  if (pageSize) params.append("pageSize", String(pageSize));

  const res = await api.get(`/sales/transactions?${params.toString()}`);

  return res.data;
};
