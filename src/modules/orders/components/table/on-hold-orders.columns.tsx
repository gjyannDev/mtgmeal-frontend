import type { ColumnDef } from "@tanstack/react-table";
import type { OnHoldOrderData } from "@/modules/orders/types/orders.types";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export const onHoldOrdersColumns: ColumnDef<OnHoldOrderData>[] = [
  {
    accessorKey: "mealPlanName",
    header: "Meal Plan",
  },
  {
    accessorKey: "customerEmail",
    header: "Customer",
    cell: ({ row }) => {
      const userId = row.original.userId;
      if (!userId) return "-";
      if (typeof userId === "string") return userId;
      return userId.email ?? "-";
    },
  },
  {
    accessorKey: "deliveryArea",
    header: "Area",
  },
  {
    accessorKey: "deliveryWindow",
    header: "Window",
  },
  {
    accessorKey: "originalDeliveryDate",
    header: "Original Date",
    cell: ({ row }) => {
      const date = row.original.originalDeliveryDate;
      if (!date) return "-";
      try {
        return format(new Date(date), "MMM dd, yyyy");
      } catch {
        return date;
      }
    },
  },
  {
    accessorKey: "deliveryDate",
    header: "Rescheduled Date",
    cell: ({ row }) => {
      const date = row.original.deliveryDate;
      try {
        return format(new Date(date), "MMM dd, yyyy");
      } catch {
        return date;
      }
    },
  },
  {
    accessorKey: "holdAttempts",
    header: "Attempt #",
    cell: ({ row }) => {
      // Get max holdAttempts from populated orders
      const orders = row.original.orderIds;
      let maxAttempts = 0;

      if (Array.isArray(orders)) {
        for (const order of orders) {
          if (typeof order === "object" && "holdAttempts" in order) {
            maxAttempts = Math.max(maxAttempts, order.holdAttempts || 0);
          }
        }
      }

      return (
        <Badge variant={maxAttempts >= 2 ? "destructive" : "secondary"}>
          {maxAttempts}
        </Badge>
      );
    },
  },
  {
    accessorKey: "holdReason",
    header: "Reason",
    cell: ({ row }) => {
      const reason = row.original.holdReason;
      if (!reason) return "-";
      return (
        <span className="max-w-200 truncate block" title={reason}>
          {reason}
        </span>
      );
    },
  },
];
