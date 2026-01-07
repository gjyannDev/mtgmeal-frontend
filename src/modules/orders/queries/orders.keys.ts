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
    }) => [...orderKeys.order.list(), filters] as const,

    list: (filters?: unknown) => [...orderKeys.order.lists(), filters] as const,

    details: () => [...orderKeys.order.all(), "detail"] as const,

    detail: (id: string) => [...orderKeys.order.details(), id] as const,

    subscription: (id: string) => ["order", "subscription", id],
  },
};
