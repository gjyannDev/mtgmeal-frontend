import type { OrderTableData } from "@/modules/orders/orders.schema";
import type { DailyKitchenViewTableData } from "../types/orders.types";

export const formatDeliveryType = (type?: string) => {
  switch (type) {
    case "local_delivery":
      return "Local Delivery";
    case "store_pickup":
      return "Store Pickup";
    default:
      return undefined;
  }
};

export const transformedDKVOrdersTableData = (
  data: OrderTableData[]
): DailyKitchenViewTableData[] => {
  return data.map((item) => ({
    id: item._id,
    customerName:
      typeof item.saleTransactionId === "string"
        ? "--"
        : item.saleTransactionId?.customerName || "--",
    mealPlanName: item.mealPlanName,
    orderStatus: item.orderStatus,
    deliveryType: formatDeliveryType(item.deliveryType) || "--",
    deliveryWindow: item.deliveryWindow,
    deliveryDate: item.deliveryDate,
    kitchenDate: item.kitchenDate,
    deliveryArea: item.deliveryArea,
  }));
};
