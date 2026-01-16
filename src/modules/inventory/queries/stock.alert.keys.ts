export const stockAlertKeys = {
  all: ["stock-alerts"] as const,
  summary: () => [...stockAlertKeys.all, "summary"] as const,
  table: (pageIndex: number, pageSize: number) =>
    [...stockAlertKeys.all, "table", { pageIndex, pageSize }] as const,
};
