export type SalesTransactionTableData = {
  id: string;
  mealPlanName: string;
  paymentMethod: string;
  dateCreated: Date | string;
  customerName: string;
  customerEmail: string;
  status: string;
  amount: number;
}

export type SalesTransactionsRawData = {
  _id: string,
  amount: number;
  createdAt: Date;
  currency: string;
  customerEmail: string;
  customerName: string;
  paymentMethodUsed: string;
  status: string;
  mealPlanName: string;
  updatedAt: Date;
};
