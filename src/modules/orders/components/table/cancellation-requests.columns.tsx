import type { ColumnDef } from "@tanstack/react-table";
import type { CancellationRequestData } from "@/modules/orders/types/orders.types";
import { capitalizeFirstLetter, formatCurrencyAmount } from "@/utils/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { CancellationReasonEnum } from "@/modules/orders/orders.schema";

const reasonLabels: Record<string, string> = {
  [CancellationReasonEnum.ChangeOfPlans]: "Change of plans",
  [CancellationReasonEnum.Unsatisfied]: "Unsatisfied",
  [CancellationReasonEnum.TooExpensive]: "Too expensive",
  [CancellationReasonEnum.FoundBetterOption]: "Found better option",
  [CancellationReasonEnum.PersonalReasons]: "Personal reasons",
  [CancellationReasonEnum.Other]: "Other",
};

const statusVariants: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  pending: "secondary",
  approved: "default",
  rejected: "destructive",
};

export const cancellationRequestsColumns: ColumnDef<CancellationRequestData>[] =
  [
    {
      accessorKey: "mealPlanName",
      header: "Meal Plan",
      cell: ({ row }) => {
        const subscription = row.original.subscriptionId;
        if (!subscription || typeof subscription === "string") return "-";
        return subscription.mealPlanName;
      },
    },
    {
      accessorKey: "customerEmail",
      header: "Customer",
      cell: ({ row }) => {
        const userId = row.original.userId;
        if (!userId || typeof userId === "string") return userId || "-";
        return userId.email ?? "-";
      },
    },
    {
      accessorKey: "reason",
      header: "Reason",
      cell: ({ row }) => {
        const reason = row.original.reason;
        return reasonLabels[reason] || capitalizeFirstLetter(reason);
      },
    },
    {
      accessorKey: "refundAmount",
      header: "Refund Amount",
      cell: ({ row }) => {
        const amount = row.original.refundAmount;
        return `₱${formatCurrencyAmount(amount)}`;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.status;
        return (
          <Badge variant={statusVariants[status] || "outline"}>
            {capitalizeFirstLetter(status)}
          </Badge>
        );
      },
    },
    {
      accessorKey: "createdAt",
      header: "Requested At",
      cell: ({ row }) => {
        const date = row.original.createdAt;
        try {
          return format(new Date(date), "MMM dd, yyyy HH:mm");
        } catch {
          return date;
        }
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        return (
          <Link to={`/admin/my-orders/cancellations/${row.original._id}`}>
            <Button variant="ghost" size="sm">
              <Eye className="h-4 w-4" />
            </Button>
          </Link>
        );
      },
    },
  ];
