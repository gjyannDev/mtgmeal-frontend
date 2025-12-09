import { useQuery } from "@tanstack/react-query";
import { getDKVOrdersTableData } from "../services/orders.services";
import type {
  DKVOrdersTableData,
  DKVOrdersTableFilterValue,
  OrdersRawData,
} from "../types/orders.types";
import { transformedDKVOrdersTableData } from "../utils/orders.utils";

export const useGetDKVOrdersTableData = ({
  kitchenDay,
  deliveryArea,
  deliveryWindow,
  pageIndex,
  pageSize,
}: DKVOrdersTableFilterValue) => {
  return useQuery<
    { rows: OrdersRawData[]; totalCount: number },
    Error,
    { rows: DKVOrdersTableData[]; totalCount: number }
  >({
    queryKey: [
      "orders",
      kitchenDay,
      deliveryArea,
      deliveryWindow,
      pageIndex,
      pageSize,
    ],
    queryFn: async () => {
      const response = await getDKVOrdersTableData({
        kitchenDay,
        deliveryArea,
        deliveryWindow,
        pageIndex,
        pageSize,
      });

      return response;
    },
    select: (data) => ({
      rows: transformedDKVOrdersTableData(data.rows), // transform the rows
      totalCount: data.totalCount,
    }),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
  });
};
