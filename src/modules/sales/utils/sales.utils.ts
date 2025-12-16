import type {
  SalesTransactionsRawData,
  SalesTransactionTableData,
} from "../types/sales.types";

export const transformedSalesTransactionTableData = (
  data: SalesTransactionsRawData[]
): SalesTransactionTableData[] => {
  return data.map((item) => ({
    id: item._id,
    mealPlanName: item.mealPlanName ?? "—",
    paymentMethod: item.paymentMethodUsed,
    transactionDate: new Date(item.transactionDate),
    customerName: item.customerName ?? "—",
    customerEmail: item.customerEmail,
    status: item.status,
    amount: item.amount,
  }));
};
