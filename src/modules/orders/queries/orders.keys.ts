export const orderKeys = {
  all: ["order"] as const,

  order: {
    all: () => [...orderKeys.all, "orders"] as const,

    lists: () => [...orderKeys.order.all(), "list"] as const,

    tableList: (filters?: {
      pageIndex?: number;
      pageSize?: number;
      kitchenDate?: string;
      deliveryArea?: string;
      deliveryWindow?: string;
      customerNotes?: string;
    }) => [...orderKeys.order.list(), filters] as const,

    list: (filters?: unknown) => [...orderKeys.order.lists(), filters] as const,

    details: () => [...orderKeys.order.all(), "detail"] as const,

    detail: (id: string) => [...orderKeys.order.details(), id] as const,

    subscription: (id: string) => ["order", "subscription", id],
  },

  cancellationRequest: {
    all: () => [...orderKeys.all, "cancellation-requests"] as const,

    lists: () => [...orderKeys.cancellationRequest.all(), "list"] as const,

    tableList: (filters?: {
      status?: string;
      pageIndex?: number;
      pageSize?: number;
    }) => [...orderKeys.cancellationRequest.lists(), filters] as const,

    details: () => [...orderKeys.cancellationRequest.all(), "detail"] as const,

    detail: (id: string) =>
      [...orderKeys.cancellationRequest.details(), id] as const,
  },

  subscription: {
    all: () => [...orderKeys.all, "subscription"] as const,
    weeklyCounts: () =>
      [...orderKeys.subscription.all(), "weekly-counts"] as const,
  },

  deliveredOrder: {
    all: () => [...orderKeys.all, "delivered-orders"] as const,

    lists: () => [...orderKeys.deliveredOrder.all(), "list"] as const,

    tableList: (filters?: {
      deliveryArea?: string;
      deliveryWindow?: string;
      startDate?: string;
      endDate?: string;
      pageIndex?: number;
      pageSize?: number;
    }) => [...orderKeys.deliveredOrder.lists(), filters] as const,

    details: () => [...orderKeys.deliveredOrder.all(), "detail"] as const,

    detail: (id: string) =>
      [...orderKeys.deliveredOrder.details(), id] as const,
  },

  onHoldOrder: {
    all: () => [...orderKeys.all, "on-hold-orders"] as const,

    lists: () => [...orderKeys.onHoldOrder.all(), "list"] as const,

    tableList: (filters?: {
      deliveryArea?: string;
      deliveryWindow?: string;
      pageIndex?: number;
      pageSize?: number;
    }) => [...orderKeys.onHoldOrder.lists(), filters] as const,

    details: () => [...orderKeys.onHoldOrder.all(), "detail"] as const,

    detail: (id: string) => [...orderKeys.onHoldOrder.details(), id] as const,
  },
};
