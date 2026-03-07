export const PeriodFilter = {
  ThisWeek: "this_week",
  ThisMonth: "this_month",
  ThisYear: "this_year",
  AllTime: "all_time",
} as const;

export type PeriodFilter = (typeof PeriodFilter)[keyof typeof PeriodFilter];

// Analytics types
export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface TotalRevenue {
  totalRevenue: number;
  totalTransactions: number;
  averageOrderValue: number;
  /** Sum of all approved refund amounts within the period (in centavos). */
  totalRefunds: number;
  /** Number of approved cancellation/refund requests within the period. */
  totalRefundCount: number;
  /** Gross revenue minus total refunds. */
  netRevenue: number;
}

export interface DailySale {
  _id: string;
  totalAmount: number;
  totalTransactions: number;
}

export interface TopMealPlan {
  _id: string;
  totalRevenue: number;
  count: number;
}

export interface MostActiveCustomer {
  _id: string;
  totalSpent: number;
  totalTransactions: number;
}

export interface AnalyticsResponse {
  period: PeriodFilter;
  dateRange: DateRange | null;
  totalRevenue: TotalRevenue;
  dailySales: DailySale[];
  topMealPlans: TopMealPlan[];
  mostActiveCustomers: MostActiveCustomer[];
}

export interface AnalyticsFilterParams {
  period?: PeriodFilter;
  startDate?: string;
  endDate?: string;
  limit?: number;
}

export type SalesTransactionTableData = {
  id: string;
  transactionId: string;
  invoiceNumber: string;
  paymentReferenceNumber: string;
  mealPlanName: string;
  paymentMethod: string;
  transactionDate: string;
  customerName: string;
  customerEmail: string;
  status: string;
  amount: number;
};

export type SalesTransactionsRawData = {
  _id: string;
  transactionId: string;
  invoiceNumber: string;
  paymentId: string;
  amount: number;
  transactionDate: string;
  createdAt: string;
  currency: string;
  customerEmail: string;
  customerName: string;
  paymentMethodUsed: string;
  status: string;
  mealPlanName: string;
  updatedAt: string;
};

export type SaleTransactionTableFilterValue = {
  transactionDate: string;
  paymentMethodUsed: string;
  pageIndex: number;
  pageSize: number;
};
