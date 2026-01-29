import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AggregatedIngredientsResponse,
  DailyKitchenViewTableData,
  DKVOrdersTableFilterValue,
  DKVOrdersTableResponse,
  GetCustomerSubscriptionReturnedRes,
  OrdersSubscriptionReturnedRes,
} from "../types/orders.types";
import { transformedDKVOrdersTableData } from "../utils/orders.utils";
import { orderService } from "@/modules/orders/services/orders.services";
import { orderKeys } from "@/modules/orders/queries/orders.keys";

export const useGetDKVOrdersTableData = (
  filters: DKVOrdersTableFilterValue,
) => {
  return useQuery<
    DKVOrdersTableResponse,
    Error,
    {
      ordersData: { rows: DailyKitchenViewTableData[]; totalCount: number };
      aggregatedIngredientsData: {
        rows: AggregatedIngredientsResponse[];
        totalCount: number;
      };
    }
  >({
    queryKey: orderKeys.order.tableList(filters),
    queryFn: async () =>
      await orderService.getDKVOrdersTableData({
        kitchenDate: filters.kitchenDate,
        deliveryArea: filters.deliveryArea,
        deliveryWindow: filters.deliveryWindow,
        pageIndex: filters.pageIndex,
        pageSize: filters.pageSize,
      }),
    select: (data) => ({
      ordersData: {
        rows: transformedDKVOrdersTableData(data.ordersData.rows),
        totalCount: data.ordersData.totalCount,
      },
      aggregatedIngredientsData: {
        rows: data.aggregatedIngredientsData.rows,
        totalCount: data.aggregatedIngredientsData.totalCount,
      },
    }),
    staleTime: 1000 * 60 * 3,
  });
};

export const useGetAllCustomerSubscription = (userId: string) => {
  return useQuery<GetCustomerSubscriptionReturnedRes[], Error>({
    queryKey: orderKeys.order.lists(),
    queryFn: () => orderService.getAllCustomerSubscriptionService(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 3,
  });
};

export const useGetOrderSubscription = (subscriptionId: string) => {
  return useQuery<OrdersSubscriptionReturnedRes[], Error>({
    queryKey: orderKeys.order.subscription(subscriptionId),
    queryFn: () => orderService.getOrderSubscriptionService(subscriptionId),
    enabled: !!subscriptionId,
    staleTime: 1000 * 60 * 3,
  });
};

export const useCancelSubscription = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (subscriptionId: string) =>
      orderService.cancelSubscription(subscriptionId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.order.lists(),
      });
    },
  });
};
