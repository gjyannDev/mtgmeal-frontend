import type { ColumnDef } from "@tanstack/react-table";
import type { PickUpOrderTableData } from "@/modules/delivery/types/delivery-board.types";
import { capitalizeFirstLetter, formatDeliveryType } from "@/utils/utils";
import { Checkbox } from "@/components/ui/checkbox";

export const storePickUpColumns: ColumnDef<PickUpOrderTableData>[] = [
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
    accessorKey: "saleTransactionId",
    header: "Customer",
    cell: ({ row }) => {
      const user = row.original.saleTransactionId;
      if (typeof user === "string") return user;
      return user.customerName || "-";
    },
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
    cell: ({ row }) => formatDeliveryType(row.original.deliveryType),
  },
  {
    accessorKey: "deliveryWindow",
    header: "Window",
  },
  {
    accessorKey: "deliveryDate",
    header: "Pickup Date",
  },
  {
    accessorKey: "deliveryArea",
    header: "Area Name",
  },
];
