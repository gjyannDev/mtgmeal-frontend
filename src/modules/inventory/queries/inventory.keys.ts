export const inventoryKeys = {
  all: ["inventory"] as const,

  items: {
    all: () => [...inventoryKeys.all, "items"] as const,

    lists: () => [...inventoryKeys.items.all(), "list"] as const,

    tableList: (filters?: { pageIndex?: number; pageSize?: number }) =>
      [...inventoryKeys.items.list(), filters] as const,

    list: (filters?: unknown) =>
      [...inventoryKeys.items.lists(), filters] as const,

    details: () => [...inventoryKeys.items.all(), "detail"] as const,

    detail: (id: string) => [...inventoryKeys.items.details(), id] as const,
  },

  meals: {
    all: () => [...inventoryKeys.all, "meals"] as const,

    lists: () => [...inventoryKeys.meals.all(), "list"] as const,

    tableList: (filters?: { pageIndex?: number; pageSize?: number }) =>
      [...inventoryKeys.meals.list(), filters] as const,

    list: (filters?: unknown) =>
      [...inventoryKeys.meals.lists(), filters] as const,

    details: () => [...inventoryKeys.meals.all(), "detail"] as const,

    detail: (id: string) => [...inventoryKeys.meals.details(), id] as const,
  },

  mealCategories: {
    all: () => [...inventoryKeys.all, "mealCategories"] as const,

    lists: () => [...inventoryKeys.mealCategories.all(), "list"] as const,

    tableList: (filters?: { pageIndex?: number; pageSize?: number }) =>
      [...inventoryKeys.mealCategories.list(), filters] as const,

    list: (filters?: unknown) =>
      [...inventoryKeys.mealCategories.lists(), filters] as const,

    details: () => [...inventoryKeys.mealCategories.all(), "detail"] as const,

    detail: (id: string) => [...inventoryKeys.mealCategories.details(), id] as const,
  },

  mealPlanMeal: {
    all: () => [...inventoryKeys.all, "mealPlanMeal"] as const,

    lists: () => [...inventoryKeys.mealCategories.all(), "list"] as const,

    list: (filters?: unknown) =>
      [...inventoryKeys.mealCategories.lists(), filters] as const,

    details: () => [...inventoryKeys.mealCategories.all(), "detail"] as const,

    detail: (id: string) => [...inventoryKeys.mealCategories.details(), id] as const,
  },
};
