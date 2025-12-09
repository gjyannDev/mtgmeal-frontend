import type { DKVOrdersTableData, OrdersRawData } from "../types/orders.types";

export const transformedDKVOrdersTableData = (
  data: OrdersRawData[]
): DKVOrdersTableData[] => {
  return data.map((item) => ({
    id: item._id,
    customerName: item.customerName,
    mealPlanName: item.mealPlanName,
    orderStatus: item.orderStatus,
    deliveryType: item.deliveryType,
    deliveryWindow: item.deliveryWindow,
  }));
};
