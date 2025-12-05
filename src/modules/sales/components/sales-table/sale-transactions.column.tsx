import { Button } from "@/components/ui/button";
import { formatDateMMDDYYYY } from "@/utils/date.utils";
import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import type { SalesTransactionTableData } from "../../types/sales.types";
import SalesTransActionDropdown from "../SalesTransActionDropdown";

export const salesColumns: ColumnDef<SalesTransactionTableData>[] = [
  {
    accessorKey: "mealPlanName",
    header: "Plan Name",
  },
  {
    accessorKey: "customerName",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          className="hover:bg-transparent hover:text-black-secondary"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
        Customer
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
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
