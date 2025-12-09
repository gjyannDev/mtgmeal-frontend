export type DailyKitchenViewTableData = {
  id: string;
  customerName: string;
  mealPlanName: string;
  orderStatus: string;
  deliveryType: string;
  deliveryWindow: string;
};

export type DKVOrdersTableFilterValue = {
  kitchenDate?: string;
  deliveryArea?: string;
  deliveryWindow?: string;
  pageIndex: number;
  pageSize: number;
};

export type OrdersRawData = {
  _id: string;
  saleTransactionId: {
    _id: string;
    customerName: string | null;
  };
  mealPlanName: string;
  orderStatus: string;
  deliveryType: string;
  deliveryWindow: string;
  deliveryDate: string;
  kitchenDate: string;
  deliveryArea: string;
  createdAt: string;
  updatedAt: string;
};

export type DKVOrdersTableData = {
  id: string;
  customerName: string;
  mealPlanName: string;
  orderStatus: string;
  deliveryType: string;
  deliveryWindow: string;
};
