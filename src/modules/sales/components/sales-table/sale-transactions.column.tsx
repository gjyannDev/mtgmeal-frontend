import { Button } from "@/components/ui/button";
import { formatDateMMDDYYYY } from "@/utils/date.utils";
import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import type { SalesTransactionTableData } from "../../types/sales.types";
import SalesTransActionDropdown from "../SalesTransActionDropdown";

export const salesColumns: ColumnDef<SalesTransactionTableData>[] = [
  {
    id: "mealPlanName",
    accessorKey: "mealPlanName",
    header: "Plan Name",
  },
  {
    id: "customerName",
    accessorKey: "customerName",
    header: ({ column }) => (
      <Button
        data-testid="customer-sorting"
        variant="ghost"
        className="flex items-center gap-2 px-0! hover:bg-transparent hover:text-black-secondary"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span>Customer</span>
        <ArrowUpDown className="h-4 w-4" />
      </Button>
    ),
  },
  {
    id: "paymentMethod",
    accessorKey: "paymentMethod",
    header: "Payment Method",
  },
  {
    id: "transactionDate",
    accessorKey: "transactionDate",
    header: "Transaction Date",
    cell: (info) => formatDateMMDDYYYY(info.getValue() as Date | string),
    sortingFn: (rowA, rowB, columnId) => {
      const a = new Date(rowA.getValue(columnId) as string).getTime();
      const b = new Date(rowB.getValue(columnId) as string).getTime();
      return a === b ? 0 : a > b ? 1 : -1;
    },
  },
  {
    id: "status",
    accessorKey: "status",
    header: "Status",
  },
  {
    id: "amount",
    accessorKey: "amount",
    header: "Amount",
  },
  {
    id: "actions",
    cell: ({ row }) => <SalesTransActionDropdown payment={row.original} />,
  },
];
