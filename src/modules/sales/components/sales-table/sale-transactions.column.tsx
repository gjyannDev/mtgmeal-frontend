import { formatDateMMDDYYYY } from "@/utils/date.utils";
import type { ColumnDef } from "@tanstack/react-table";
import type { SalesTransactionTableData } from "../../types/sales.types";
import SalesTransActionDropdown from "../SalesTransActionDropdown";

export const salesColumns: ColumnDef<SalesTransactionTableData>[] = [
  {
    accessorKey: "mealPlanName",
    header: "Plan Name",
  },
  {
    accessorKey: "customerName",
    header: "Customer",
  },
  {
    accessorKey: "paymentMethod",
    header: "Payment Method",
  },
  {
    accessorKey: "dateCreated",
    header: "Date Created",
    cell: (info) => formatDateMMDDYYYY(info.getValue() as Date | string),
    sortingFn: (rowA, rowB, columnId) => {
      const a = new Date(rowA.getValue(columnId) as string).getTime();
      const b = new Date(rowB.getValue(columnId) as string).getTime();
      return a === b ? 0 : a > b ? 1 : -1;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    id: "actions",
    cell: ({ row }) => <SalesTransActionDropdown payment={row.original} />,
  },
];
