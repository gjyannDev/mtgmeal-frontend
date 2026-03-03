import type { ChartConfig } from "@/components/ui/chart";

export const stockConfig = {
  value: {
    label: "Items",
  },

  "Out of Stock": {
    label: "Out of Stock",
    color: "hsl(0, 84%, 60%)", // red
  },

  Critical: {
    label: "Critical",
    color: "hsl(25, 95%, 53%)", // orange
  },

  "Low Stock": {
    label: "Low Stock",
    color: "hsl(45, 93%, 47%)", // yellow
  },

  "Reorder Needed": {
    label: "Reorder Needed",
    color: "hsl(280, 87%, 65%)", // purple
  },

  Adequate: {
    label: "Adequate",
    color: "hsl(142, 71%, 45%)", // green
  },
} satisfies ChartConfig;

export const topMealPlansConfig = {
  revenue: {
    label: "Revenue (₱)",
    color: "hsl(142, 71%, 45%)",
  },
} satisfies ChartConfig;
