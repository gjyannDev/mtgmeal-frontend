import type { AnalyticsFilterParams } from "../types/sales.types";

export const salesKeys = {
  all: () => ["sales"] as const,
  analytics: {
    all: () => [...salesKeys.all(), "analytics"] as const,
    filtered: (filters: AnalyticsFilterParams) =>
      [...salesKeys.analytics.all(), filters] as const,
  },
  transactions: {
    all: () => [...salesKeys.all(), "transactions"] as const,
  },
};
