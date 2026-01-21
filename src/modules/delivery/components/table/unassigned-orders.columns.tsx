import type { ColumnDef } from "@tanstack/react-table";
import type { UnassignedOrderTableData } from "@/modules/delivery/types/delivery-board.types";
import { capitalizeFirstLetter, formatDeliveryType } from "@/utils/utils";

export const unAssignedOrdersColumns: ColumnDef<UnassignedOrderTableData>[] = [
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
    header: "Delivery Date",
  },
  {
    accessorKey: "deliveryArea",
    header: "Area Name",
  },
];
