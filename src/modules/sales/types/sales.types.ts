export type SalesTransactionTableData = {
  id: string;
  mealPlanName: string;
  paymentMethod: string;
  transactionDate: Date | string;
  customerName: string;
  customerEmail: string;
  status: string;
  amount: number;
}

export type SalesTransactionsRawData = {
  _id: string,
  amount: number;
  transactionDate: Date;
  currency: string;
  customerEmail: string;
  customerName: string;
  paymentMethodUsed: string;
  status: string;
  mealPlanName: string;
  updatedAt: Date;
};

export type SaleTransactionTableFilterValue = {
  transactionDate: string;
  paymentMethodUsed: string;
  pageIndex: number;
  pageSize: number;
};
