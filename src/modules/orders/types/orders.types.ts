export type DailyKitchenViewTableData = {
  id: string;
  customerName: string;
  mealPlanName: string;
  orderStatus: string;
  deliveryType: string;
  deliveryWindow: string;
};

export type DKVOrdersTableFilterValue = {
  kitchenDay?: string;
  deliveryArea?: string;
  deliveryWindow?: string;
  pageIndex: number;
  pageSize: number;
};

export type OrdersRawData = {
  _id: string;
  customerName: string;
  mealPlanName: string;
  orderStatus: string;
  deliveryType: string;
  deliveryWindow: string;
  createdAt: Date;
  updatedAt: Date;
};

export type DKVOrdersTableData = {
  id: string;
  customerName: string;
  mealPlanName: string;
  orderStatus: string;
  deliveryType: string;
  deliveryWindow: string;
};
