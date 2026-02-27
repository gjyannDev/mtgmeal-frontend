import { formatDeliveryType } from "@/utils/utils";
import type {
  DailyKitchenViewTableData,
  NoteType,
  OrdersSubscriptionReturnedRes,
  OrderTableData,
  TransformedOrder,
} from "../types/orders.types";
import {
  ALLERGY_KEYWORDS,
  DELIVERY_KEYWORDS,
} from "@/modules/orders/config/order.config";

export function detectNoteType(note: string): NoteType {
  const lower = note.toLowerCase();
  const allergyMatch = Object.values(ALLERGY_KEYWORDS)
    .flat()
    .some((keyword) => lower.includes(keyword));

  if (allergyMatch) return "allergy";

  const deliveryMatch = DELIVERY_KEYWORDS.some((keyword) =>
    lower.includes(keyword),
  );

  if (deliveryMatch) return "delivery";

  return "general";
}

export const transformedDKVOrdersTableData = (
  data: OrderTableData[],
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
    customerNotes: item.customerNotes || "",
  }));
};

export function transformOrdersSubscriptionData(
  data: OrdersSubscriptionReturnedRes[],
): TransformedOrder[] {
  return data.map((order, idx) => ({
    day: idx + 1,
    date: new Date(order.deliveryDate).toLocaleDateString("en-US"), // Format as MM/DD/YYYY
    status: order.orderStatus,
  }));
}
