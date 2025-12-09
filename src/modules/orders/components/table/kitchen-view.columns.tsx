import type { ColumnDef } from "@tanstack/react-table";
import type { DailyKitchenViewTableData } from "../../types/orders.types";

export const kitchenViewColumns: ColumnDef<DailyKitchenViewTableData>[] = [
  {
    accessorKey: "customerName",
    header: "Customer Name",
  },
  {
    accessorKey: "mealPlanName",
    header: "Meal Plan",
  },
  {
    accessorKey: "orderStatus",
    header: "Status",
  },
  {
    accessorKey: "deliveryType",
    header: "Delivery Type",
  },
  {
    accessorKey: "deliveryWindow",
    header: "Window",
  },
  {
    accessorKey: "kitchenDate",
    header: "Kitchen Date",
  },
  {
    accessorKey: "deliveryDate",
    header: "Delivery Date",
  },
  {
    accessorKey: "deliveryArea",
    header: "Area Name",
  },
];
