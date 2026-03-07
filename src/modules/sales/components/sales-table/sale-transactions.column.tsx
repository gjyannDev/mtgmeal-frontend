import { Button } from "@/components/ui/button";
import type { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import type { SalesTransactionTableData } from "../../types/sales.types";
import SalesTransActionDropdown from "../SalesTransActionDropdown";
import { formatCurrencyAmount } from "@/utils/utils";
import { Badge } from "@/components/ui/badge";
import { formatDateTimeToDisplay } from "../../utils/sales.utils";

const statusVariant = (status: string) => {
  switch (status) {
    case "succeeded":
      return "default";
    case "awaiting_payment_method":
    case "processing":
      return "secondary";
    case "failed":
      return "destructive";
    default:
      return "outline";
  }
};

const statusLabel = (status: string) => {
  switch (status) {
    case "succeeded":
      return "Paid";
    case "awaiting_payment_method":
      return "Awaiting Payment";
    case "processing":
      return "Processing";
    case "failed":
      return "Failed";
    default:
      return status;
  }
};

export const salesColumns: ColumnDef<SalesTransactionTableData>[] = [
  {
    id: "transactionId",
    accessorKey: "transactionId",
    header: "Transaction ID",
  },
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
    header: "Transaction Date & Time",
    cell: ({ row }) => formatDateTimeToDisplay(row.original.transactionDate),
    sortingFn: (rowA, rowB, columnId) => {
      const a = new Date(rowA.getValue(columnId) as string).getTime();
      const b = new Date(rowB.getValue(columnId) as string).getTime();
      return a === b ? 0 : a > b ? 1 : -1;
    },
  },
  {
    id: "status",
    accessorKey: "status",
    header: "Payment Status",
    cell: ({ row }) => (
      <Badge variant={statusVariant(row.original.status)}>
        {statusLabel(row.original.status)}
      </Badge>
    ),
  },
  {
    id: "amount",
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => `₱${formatCurrencyAmount(row.original.amount)}`,
  },
  {
    id: "actions",
    cell: ({ row }) => <SalesTransActionDropdown payment={row.original} />,
  },
];
