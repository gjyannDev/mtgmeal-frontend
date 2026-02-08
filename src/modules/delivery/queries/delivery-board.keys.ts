import type {
  DeliveryBoardFilterValue,
  DeliveryTasksFilterValue,
  RiderFilterTypes,
  RouteOptimizerFilterValue,
  OnlineRidersFilterValue,
} from "../types/delivery-board.types";

export const deliveryBoardKeys = {
  all: ["delivery-board"] as const,

  // Unassigned Orders
  unassignedOrders: {
    all: () => [...deliveryBoardKeys.all, "unassigned-orders"] as const,

    grouped: (
      filters?: Omit<DeliveryBoardFilterValue, "pageIndex" | "pageSize">,
    ) =>
      [
        ...deliveryBoardKeys.unassignedOrders.all(),
        "grouped",
        filters,
      ] as const,

    list: (filters?: DeliveryBoardFilterValue) =>
      [...deliveryBoardKeys.unassignedOrders.all(), "list", filters] as const,
  },

  // PickUp Orders
  pickUpOrders: {
    all: () => [...deliveryBoardKeys.all, "pickUpOrders"] as const,

    grouped: (
      filters?: Omit<DeliveryBoardFilterValue, "pageIndex" | "pageSize">,
    ) => [...deliveryBoardKeys.pickUpOrders.all(), "grouped", filters] as const,

    list: (filters?: DeliveryBoardFilterValue) =>
      [...deliveryBoardKeys.pickUpOrders.all(), "list", filters] as const,
  },

  // Delivery Tasks
  tasks: {
    all: () => [...deliveryBoardKeys.all, "tasks"] as const,

    lists: () => [...deliveryBoardKeys.tasks.all(), "list"] as const,

    list: (filters?: DeliveryTasksFilterValue) =>
      [...deliveryBoardKeys.tasks.lists(), filters] as const,

    details: () => [...deliveryBoardKeys.tasks.all(), "detail"] as const,

    detail: (taskId: string) =>
      [...deliveryBoardKeys.tasks.details(), taskId] as const,
  },

  // Riders
  riders: {
    all: () => [...deliveryBoardKeys.all, "riders"] as const,

    available: ({ deliveryArea, deliveryWindow, isActive }: RiderFilterTypes) =>
      [
        ...deliveryBoardKeys.riders.all(),
        "available",
        deliveryArea,
        deliveryWindow,
        isActive,
      ] as const,
    details: () => [...deliveryBoardKeys.riders.all(), "detail"] as const,

    detail: (id: string) =>
      [...deliveryBoardKeys.riders.details(), id] as const,
  },

  // Route Optimizer
  routeOptimizer: {
    all: () => [...deliveryBoardKeys.all, "route-optimizer"] as const,

    tasks: (filters?: RouteOptimizerFilterValue) =>
      [...deliveryBoardKeys.routeOptimizer.all(), "tasks", filters] as const,
  },

  // GPS Tracking / Online Riders
  tracking: {
    all: () => [...deliveryBoardKeys.all, "tracking"] as const,

    onlineRiders: (filters?: OnlineRidersFilterValue) =>
      [...deliveryBoardKeys.tracking.all(), "online-riders", filters] as const,
  },
};
