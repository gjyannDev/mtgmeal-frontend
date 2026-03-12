import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deliveryBoardKeys } from "./delivery-board.keys";
import { deliveryBoardService } from "../services/delivery-board.services";
import type {
  AssignRiderBody,
  CreateDeliveryTaskBody,
  CreateDeliveryTasksFromGroupingBody,
  DeliveryBoardFilterValue,
  DeliveryTask,
  DeliveryTasksFilterValue,
  DeliveryTasksResponse,
  UnassignedOrdersListResponse,
  GroupedUnassignedOrdersResponse,
  RiderFilterTypes,
  RiderOptionsReturnedData,
  RiderProfileByIdResponse,
  RidersResponse,
  UpdateTaskStatusBody,
  CreateAssignedMultipleTaskBody,
  StorePickUpFilterValue,
  PickUpListResponse,
  GenerateLabelsParams,
  DeliveryByTokenResponse,
  UpdateStatusViaQrBody,
  RouteOptimizerFilterValue,
  RouteOptimizerTasksResponse,
  UpdateTaskSequencesBody,
  AssignRiderWithSequencesBody,
  OnlineRidersFilterValue,
  OnlineRidersResponse,
} from "../types/delivery-board.types";
import { mapRidersToOptions } from "@/utils/select-options.utils";
import type { SelectOption } from "@/modules/inventory/types/inventory.types";

// ============ Unassigned Orders Queries ============
export const useGetGroupedUnassignedOrders = (
  filters: Omit<DeliveryBoardFilterValue, "pageIndex" | "pageSize">,
) => {
  return useQuery<GroupedUnassignedOrdersResponse, Error>({
    queryKey: deliveryBoardKeys.unassignedOrders.grouped(filters),
    queryFn: () => deliveryBoardService.getGroupedUnassignedOrders(filters),
    enabled: !!filters.deliveryDate,
    staleTime: 1000 * 60 * 2,
  });
};

export const useGetUnassignedOrdersList = ({
  deliveryDate,
  deliveryArea,
  deliveryWindow,
  pageIndex,
  pageSize,
}: DeliveryBoardFilterValue) => {
  return useQuery<
    UnassignedOrdersListResponse,
    Error,
    UnassignedOrdersListResponse
  >({
    queryKey: deliveryBoardKeys.unassignedOrders.list({
      deliveryDate,
      deliveryArea,
      deliveryWindow,
      pageIndex,
      pageSize,
    }),
    queryFn: async () =>
      await deliveryBoardService.getUnassignedOrdersList({
        deliveryDate,
        deliveryArea,
        deliveryWindow,
        pageIndex,
        pageSize,
      }),
    enabled: !!deliveryDate,
    select: (data) => data,
    staleTime: 1000 * 60 * 2,
  });
};

// ============ Delivery Tasks Queries ============
export const useGetDeliveryTasks = ({
  deliveryDate,
  deliveryArea,
  deliveryWindow,
  taskStatus,
  assignedRiderId,
  pageIndex,
  pageSize,
}: DeliveryTasksFilterValue) => {
  return useQuery<DeliveryTasksResponse, Error, DeliveryTasksResponse>({
    queryKey: deliveryBoardKeys.tasks.list({
      deliveryDate,
      deliveryArea,
      deliveryWindow,
      taskStatus,
      assignedRiderId,
      pageIndex,
      pageSize,
    }),
    queryFn: async () =>
      await deliveryBoardService.getDeliveryTasks({
        deliveryDate,
        deliveryArea,
        deliveryWindow,
        taskStatus,
        assignedRiderId,
        pageIndex,
        pageSize,
      }),
    enabled: !!deliveryDate,
    select: (data) => data,
    staleTime: 1000 * 60 * 2,
  });
};

export const useGetDeliveryTaskById = (taskId: string) => {
  return useQuery<DeliveryTask, Error>({
    queryKey: deliveryBoardKeys.tasks.detail(taskId),
    queryFn: () => deliveryBoardService.getDeliveryTaskById(taskId),
    enabled: !!taskId,
    staleTime: 1000 * 60 * 2,
  });
};

// ============ Riders Queries ============
export const useGetAvailableRiders = ({
  deliveryArea,
  deliveryWindow,
  isActive,
}: RiderFilterTypes) => {
  return useQuery<RidersResponse, Error>({
    queryKey: deliveryBoardKeys.riders.available({
      deliveryArea,
      deliveryWindow,
      isActive,
    }),
    queryFn: () =>
      deliveryBoardService.getAvailableRiders({
        deliveryArea,
        deliveryWindow,
        isActive,
      }),
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetAvailableRidersOptions = ({
  deliveryArea,
  deliveryWindow,
  isActive,
}: RiderFilterTypes) => {
  return useQuery<RiderOptionsReturnedData[], Error, SelectOption[]>({
    queryKey: deliveryBoardKeys.riders.available({
      deliveryArea,
      deliveryWindow,
      isActive,
    }),
    queryFn: () =>
      deliveryBoardService.getAvailableRidersOptions({
        deliveryArea,
        deliveryWindow,
        isActive,
      }),
    select: (data) => mapRidersToOptions(data),
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetRiderProfileById = (id: string) => {
  return useQuery<RiderProfileByIdResponse>({
    queryKey: deliveryBoardKeys.riders.detail(id),
    queryFn: () => deliveryBoardService.getRiderProfileById(id),
    enabled: !!id,
  });
};

export const useGetRiderProfileByUserId = (userId: string) => {
  return useQuery<RiderProfileByIdResponse>({
    queryKey: deliveryBoardKeys.riders.detail(userId),
    queryFn: () => deliveryBoardService.getRiderProfileByUserId(userId),
    enabled: !!userId,
  });
};

// ============ Mutations ============

export const useCreateDeliveryTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateDeliveryTaskBody) =>
      deliveryBoardService.createDeliveryTask(body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.unassignedOrders.all(),
      });
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

export const useCreateDeliveryTasksFromGrouping = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateDeliveryTasksFromGroupingBody) =>
      deliveryBoardService.createDeliveryTasksFromGrouping(body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.unassignedOrders.all(),
      });
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

export const useCreateAndAssignTasks = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateAssignedMultipleTaskBody) =>
      deliveryBoardService.createAndAssignTasks(body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.unassignedOrders.all(),
      });
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

export const useAssignRider = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      body,
      skipValidation,
    }: {
      taskId: string;
      body: AssignRiderBody;
      skipValidation?: boolean;
    }) => deliveryBoardService.assignRider(taskId, body, skipValidation),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

export const useUnassignRider = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => deliveryBoardService.unassignRider(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

export const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      body,
    }: {
      taskId: string;
      body: UpdateTaskStatusBody;
    }) => deliveryBoardService.updateTaskStatus(taskId, body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

export const useMarkOrderPickedUp = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderId: string) =>
      deliveryBoardService.markOrderPickedUp(orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.pickUpOrders.all(),
      });
    },
  });
};

export const useMarkMultipleOrdersAsPickedUp = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderIds: string[]) =>
      deliveryBoardService.markMultipleOrdersAsPickedUp(orderIds),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.pickUpOrders.all(),
      });
    },
  });
};

export const useGetUnassignedPickUpOrdersTable = ({
  deliveryDate,
  deliveryArea,
  deliveryWindow,
  pageIndex,
  pageSize,
}: StorePickUpFilterValue) => {
  return useQuery<PickUpListResponse, Error, PickUpListResponse>({
    queryKey: deliveryBoardKeys.pickUpOrders.list({
      deliveryDate,
      deliveryArea,
      deliveryWindow,
      pageIndex,
      pageSize,
    }),
    queryFn: async () =>
      await deliveryBoardService.getUnassignedPickUpOrdersTable({
        deliveryDate,
        deliveryArea,
        deliveryWindow,
        pageIndex,
        pageSize,
      }),
    enabled: !!deliveryDate,
    select: (data) => data,
    staleTime: 1000 * 60 * 2,
  });
};

// ============ Delivery Labels Queries & Mutations ============

export const useGenerateLabels = () => {
  return useMutation({
    mutationFn: (params: GenerateLabelsParams) =>
      deliveryBoardService.generateLabels(params),
  });
};

export const useDownloadLabelsPdf = () => {
  return useMutation({
    mutationFn: (params: GenerateLabelsParams) =>
      deliveryBoardService.downloadLabelsPdf(params),
  });
};

export const useGetDeliveryByToken = (token: string) => {
  return useQuery<DeliveryByTokenResponse, Error>({
    queryKey: ["delivery-label", "token", token],
    queryFn: () => deliveryBoardService.getDeliveryByToken(token),
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
  });
};

export const useUpdateStatusViaQr = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      token,
      body,
    }: {
      token: string;
      body: UpdateStatusViaQrBody;
    }) => deliveryBoardService.updateStatusViaQr(token, body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

// ============ Route Optimizer Queries ============

export const useGetTasksForRouteOptimizer = (
  filters: RouteOptimizerFilterValue,
  enabled = true,
) => {
  return useQuery<RouteOptimizerTasksResponse, Error>({
    queryKey: deliveryBoardKeys.routeOptimizer.tasks(filters),
    queryFn: () => deliveryBoardService.getTasksForRouteOptimizer(filters),
    enabled:
      enabled &&
      !!filters.deliveryDate &&
      !!filters.deliveryArea &&
      !!filters.deliveryWindow,
    staleTime: 1000 * 60 * 2,
  });
};

export const useUpdateTaskSequences = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: UpdateTaskSequencesBody) =>
      deliveryBoardService.updateTaskSequences(body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.routeOptimizer.all(),
      });
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

export const useCreateTasksWithoutRider = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateDeliveryTasksFromGroupingBody) =>
      deliveryBoardService.createTasksWithoutRider(body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.unassignedOrders.all(),
      });
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.routeOptimizer.all(),
      });
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

export const useAssignRiderWithSequences = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: AssignRiderWithSequencesBody) =>
      deliveryBoardService.assignRiderWithSequences(body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.routeOptimizer.all(),
      });
      queryClient.invalidateQueries({
        queryKey: deliveryBoardKeys.tasks.all(),
      });
    },
  });
};

// ============ GPS Tracking / Online Riders Queries ============

/**
 * Get all online riders with their current locations
 */
export const useGetOnlineRiders = (filters?: OnlineRidersFilterValue) => {
  return useQuery<OnlineRidersResponse, Error>({
    queryKey: deliveryBoardKeys.tracking.onlineRiders(filters),
    queryFn: () => deliveryBoardService.getOnlineRiders(filters),
    staleTime: 1000 * 10, // 10 seconds - we want frequent updates
    refetchInterval: 1000 * 15, // Refetch every 15 seconds as fallback
  });
};

/**
 * Get all riders (active/not-deleted) for the admin roster table
 */
export const useGetAllRiders = () => {
  return useQuery<RidersResponse, Error>({
    queryKey: [...deliveryBoardKeys.riders.all(), "all"],
    queryFn: () => deliveryBoardService.getAvailableRiders({ isActive: true }),
    staleTime: 1000 * 60 * 2,
  });
};
