import type { ColumnDef } from "@tanstack/react-table";
import type { DailyKitchenViewTableData } from "../../types/orders.types";
import { capitalizeFirstLetter } from "@/utils/utils";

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
    cell: ({ row }) => capitalizeFirstLetter(row.original.orderStatus),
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
  {
    accessorKey: "customerNotes",
    header: "Customer Notes",
  },
];
