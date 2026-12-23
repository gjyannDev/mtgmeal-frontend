import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AggregatedIngredientsResponse,
  CancellationRequestData,
  CancellationRequestsFilterValue,
  CreateCancellationRequestDto,
  DailyKitchenViewTableData,
  DeliveredOrderData,
  DeliveredOrdersFilterValue,
  DKVOrdersTableFilterValue,
  DKVOrdersTableResponse,
  GetCustomerSubscriptionReturnedRes,
  OnHoldOrderData,
  OnHoldOrdersFilterValue,
  OrdersSubscriptionReturnedRes,
  PaginatedCancellationRequestResponse,
  PaginatedDeliveredOrderResponse,
  PaginatedOnHoldOrderResponse,
  ProcessCancellationRequestDto,
  WeeklySubscriptionCount,
} from "../types/orders.types";
import { transformedDKVOrdersTableData } from "../utils/orders.utils";
import { orderService } from "@/modules/orders/services/orders.services";
import { orderKeys } from "@/modules/orders/queries/orders.keys";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";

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
        customerNotes: filters.customerNotes,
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

// ============ Cancellation Request Queries ============
export const useCreateCancellationRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCancellationRequestDto) =>
      orderService.createCancellationRequest(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.cancellationRequest.lists(),
      });
      queryClient.invalidateQueries({
        queryKey: orderKeys.order.lists(),
      });
    },
  });
};

export const useGetCancellationRequests = (
  filters: CancellationRequestsFilterValue,
) => {
  return useQuery<PaginatedCancellationRequestResponse, Error>({
    queryKey: orderKeys.cancellationRequest.tableList(filters),
    queryFn: () => orderService.getCancellationRequests(filters),
    staleTime: 1000 * 60 * 3,
  });
};

export const useGetCancellationRequestById = (requestId: string) => {
  return useQuery<CancellationRequestData, Error>({
    queryKey: orderKeys.cancellationRequest.detail(requestId),
    queryFn: () => orderService.getCancellationRequestById(requestId),
    enabled: !!requestId,
    staleTime: 1000 * 60 * 3,
  });
};

export const useProcessCancellationRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      requestId,
      data,
    }: {
      requestId: string;
      data: ProcessCancellationRequestDto;
    }) => orderService.processCancellationRequest(requestId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.cancellationRequest.lists(),
      });
    },
  });
};

// ============ Delivered Order Queries ============
export const useGetDeliveredOrders = (filters: DeliveredOrdersFilterValue) => {
  return useQuery<PaginatedDeliveredOrderResponse, Error>({
    queryKey: orderKeys.deliveredOrder.tableList(filters),
    queryFn: () => orderService.getDeliveredOrders(filters),
    staleTime: 1000 * 60 * 3,
  });
};

export const useGetDeliveredOrderById = (taskId: string) => {
  return useQuery<DeliveredOrderData, Error>({
    queryKey: orderKeys.deliveredOrder.detail(taskId),
    queryFn: () => orderService.getDeliveredOrderById(taskId),
    enabled: !!taskId,
    staleTime: 1000 * 60 * 3,
  });
};

// ==================== SUBSCRIPTION QUERIES ====================

export const useGetWeeklySubscriptionCounts = () => {
  const { user } = useAuthUserStore();

  return useQuery<WeeklySubscriptionCount[], Error>({
    queryKey: orderKeys.subscription.weeklyCounts(),
    queryFn: () => orderService.getWeeklySubscriptionCounts(),
    enabled: !!user, // needs login; a 401 here would send guests to sign-in
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};

// ============ Bulk Order Status Mutations ============
export const useBulkUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: {
      orderIds: string[];
      orderStatus: "in_kitchen" | "prepared";
    }) => orderService.bulkUpdateOrderStatus(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.order.lists(),
      });
    },
  });
};

export const useBulkUpdateOrderStatusByFilter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: {
      kitchenDate: string;
      deliveryArea?: string;
      deliveryWindow?: string;
      customerNotes?: "with_notes" | "without_notes";
      orderStatus: "in_kitchen" | "prepared";
    }) => orderService.bulkUpdateOrderStatusByFilter(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.order.lists(),
      });
    },
  });
};

// ============ On-Hold Order Queries ============
export const useGetOnHoldOrders = (filters: OnHoldOrdersFilterValue) => {
  return useQuery<PaginatedOnHoldOrderResponse, Error>({
    queryKey: orderKeys.onHoldOrder.tableList(filters),
    queryFn: () => orderService.getOnHoldOrders(filters),
    staleTime: 1000 * 60 * 3,
  });
};

export const useGetOnHoldOrderById = (taskId: string) => {
  return useQuery<OnHoldOrderData, Error>({
    queryKey: orderKeys.onHoldOrder.detail(taskId),
    queryFn: () => orderService.getOnHoldOrderById(taskId),
    enabled: !!taskId,
    staleTime: 1000 * 60 * 3,
  });
};

export const useCancelOnHoldTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      adminNotes,
    }: {
      taskId: string;
      adminNotes?: string;
    }) => orderService.cancelOnHoldTask(taskId, { adminNotes }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: orderKeys.onHoldOrder.lists(),
      });
    },
  });
};
