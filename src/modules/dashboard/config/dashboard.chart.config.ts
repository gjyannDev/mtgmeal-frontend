import type { ChartConfig } from "@/components/ui/chart";

export const stockConfig = {
  value: {
    label: "Items",
  },

  "Out of Stock": {
    label: "Out of Stock",
    color: "hsl(var(--destructive))", // red
  },

  "Low Stock": {
    label: "Low Stock",
    color: "hsl(var(--warning))", // yellow
  },

  "Reorder Needed": {
    label: "Reorder Needed",
    color: "hsl(var(--secondary))", // purple
  },

  Adequate: {
    label: "Adequate",
    color: "hsl(var(--success))", // green
  },
} satisfies ChartConfig;

export const topMealPlansConfig = {
  revenue: {
    label: "Revenue (₱)",
    color: "hsl(142, 71%, 45%)",
  },
} satisfies ChartConfig;
