export const mealPlanKeys = {
  all: ["meal-plan"] as const,

  mealPlanCategory: {
    all: () => [...mealPlanKeys.all, "category"] as const,

    lists: () => [...mealPlanKeys.mealPlanCategory.all(), "list"] as const,

    list: (filters?: unknown) =>
      [...mealPlanKeys.mealPlanCategory.lists(), filters] as const,

    details: () => [...mealPlanKeys.mealPlanCategory.all(), "detail"] as const,

    detail: (id: string) =>
      [...mealPlanKeys.mealPlanCategory.details(), id] as const,
  },

  weeklyMenu: {
    all: () => [...mealPlanKeys.all, "category"] as const,

    lists: () => [...mealPlanKeys.mealPlanCategory.all(), "list"] as const,

    tableList: (filters?: { pageIndex?: number; pageSize?: number }) =>
      [...mealPlanKeys.weeklyMenu.list(), filters] as const,

    list: (filters?: unknown) =>
      [...mealPlanKeys.mealPlanCategory.lists(), filters] as const,

    details: () => [...mealPlanKeys.mealPlanCategory.all(), "detail"] as const,

    detail: (id: string) =>
      [...mealPlanKeys.mealPlanCategory.details(), id] as const,
  },
};
