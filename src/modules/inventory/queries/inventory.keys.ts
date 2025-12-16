export const inventoryKeys = {
  all: ["inventory"] as const,

  items: {
    all: () => [...inventoryKeys.all, "items"] as const,

    lists: () => [...inventoryKeys.items.all(), "list"] as const,

    list: (filters?: unknown) =>
      [...inventoryKeys.items.lists(), filters] as const,

    details: () => [...inventoryKeys.items.all(), "detail"] as const,

    detail: (id: string) => [...inventoryKeys.items.details(), id] as const,
  },
};
