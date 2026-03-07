export const purchaseRequestKeys = {
  all: ["purchase-requests"] as const,
  list: (params?: Record<string, unknown>) =>
    [...purchaseRequestKeys.all, "list", params] as const,
  detail: (id: string) => [...purchaseRequestKeys.all, "detail", id] as const,
};
