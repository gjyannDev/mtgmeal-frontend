import api from "@/app/config/axios.client";
import type { SaleTransactionTableFilterValue } from "../types/sales.types";

export const getSalesTransactions = async ({
  transactionDate,
  paymentMethodUsed,
  pageIndex,
  pageSize,
}: SaleTransactionTableFilterValue) => {
  const params = new URLSearchParams();

  if (transactionDate) params.append("transactionDate", transactionDate);
  if (paymentMethodUsed) params.append("paymentMethodUsed", paymentMethodUsed);
  if (pageIndex !== undefined) params.append("pageIndex", String(pageIndex));
  if (pageSize) params.append("pageSize", String(pageSize));

  const res = await api.get(`/sales/transactions?${params.toString()}`);

  return res.data;
};
