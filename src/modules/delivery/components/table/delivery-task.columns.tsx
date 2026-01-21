import type { ColumnDef } from "@tanstack/react-table";
import type { DeliveryTaskTableData } from "@/modules/delivery/types/delivery-board.types";
import { capitalizeFirstLetter } from "@/utils/utils";

export const deliveryTaskColumns: ColumnDef<DeliveryTaskTableData>[] = [
  {
    accessorKey: "customerName",
    header: "Customer Name",
  },
  {
    accessorKey: "taskStatus",
    header: "Task Status",
    cell: ({ row }) => capitalizeFirstLetter(row.original.taskStatus),
  },
  {
    accessorKey: "deliveryDate",
    header: "Delivery Date",
  },
  {
    accessorKey: "riderName",
    header: "Rider Name",
  },
  {
    accessorKey: "deliveryArea",
    header: "Delivery Area",
  },
];
