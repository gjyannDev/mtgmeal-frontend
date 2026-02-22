import type { ColumnDef } from "@tanstack/react-table";
import type { DailyKitchenViewTableData } from "../../types/orders.types";
import { capitalizeFirstLetter } from "@/utils/utils";
import { Checkbox } from "@/components/ui/checkbox";

export const kitchenViewColumns: ColumnDef<DailyKitchenViewTableData>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },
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
