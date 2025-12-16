import api from "@/app/config/axios.client";
import type { DKVOrdersTableFilterValue } from "../types/orders.types";

export const getDKVOrdersTableData = async ({
  kitchenDate,
  deliveryArea,
  deliveryWindow,
  pageIndex,
  pageSize,
}: DKVOrdersTableFilterValue) => {
  const params = new URLSearchParams();

  if (kitchenDate) params.append("kitchenDate", kitchenDate);
  if (deliveryArea) params.append("deliveryArea", deliveryArea);
  if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);
  if (pageIndex) params.append("pageIndex", String(pageIndex));
  if (pageSize) params.append("pageSize", String(pageSize));

  const res = await api.get(`/order/get-orders?${params.toString()}`);

  return res.data;
};
