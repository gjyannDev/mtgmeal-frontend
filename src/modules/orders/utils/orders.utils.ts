import type {
  DailyKitchenViewTableData,
  OrdersRawData,
} from "../types/orders.types";

export const formatDeliveryType = (type: string) => {
  switch (type) {
    case "local_delivery":
      return "Local Delivery";

    case "store_pickup":
      return "Store Pickup";
    default:
      break;
  }
};

export const transformedDKVOrdersTableData = (
  data: OrdersRawData[]
): DailyKitchenViewTableData[] => {
  return data.map((item) => ({
    id: item._id,
    customerName: item.saleTransactionId.customerName || "--",
    mealPlanName: item.mealPlanName,
    orderStatus: item.orderStatus,
    deliveryType: formatDeliveryType(item.deliveryType) || "--",
    deliveryWindow: item.deliveryWindow,
    deliveryDate: item.deliveryDate,
    kitchenDate: item.kitchenDate,
    deliveryArea: item.deliveryArea,
  }));
};
