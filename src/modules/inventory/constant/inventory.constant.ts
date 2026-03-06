export const CATEGORY_LABELS: Record<string, string> = {
  meat: "Meat",
  vegetables: "Vegetables",
  fruits: "Fruits",
  dairy: "Dairy",
  dry_goods: "Dry Goods",
  spices: "Spices",
  beverages: "Beverages",
  condiments: "Condiments",
  frozen_goods: "Frozen Goods",
  packaging: "Packaging",
};

export const PACKAGING_LABELS: Record<string, string> = {
  sack: "Sack",
  box: "Box",
  tray: "Tray",
  pack: "Pack",
  bottle: "Bottle",
  can: "Can",
};

export const STOCK_STATUS_CONFIG: Record<
  string,
  { label: string; className: string }
> = {
  critical: {
    label: "Critical",
    className: "bg-red-100 text-red-700 border-red-200",
  },
  high: {
    label: "High",
    className: "bg-orange-100 text-orange-700 border-orange-200",
  },
  medium: {
    label: "Medium",
    className: "bg-yellow-100 text-yellow-700 border-yellow-200",
  },
  low: { label: "Low", className: "bg-blue-100 text-blue-700 border-blue-200" },
  good: {
    label: "Good",
    className: "bg-green-100 text-green-700 border-green-200",
  },
};
