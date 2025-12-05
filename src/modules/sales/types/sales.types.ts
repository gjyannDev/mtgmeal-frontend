export type SalesTransactionTableData = {
  id: string;
  mealPlanName: string;
  paymentMethod: string;
  dateCreated: Date | string;
  customerName: string;
  status: string;
}

export type SalesTransactionsRawData = {
  _id: string,
  amount: number;
  createdAt: Date;
  currency: string;
  customerEmail: string;
  paymentMethodUsed: string;
  status: string;
  mealPlanName: string;
  updatedAt: Date;
};
