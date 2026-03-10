import type { ColumnDef } from "@tanstack/react-table";
import type { DeliveredOrderData } from "@/modules/orders/types/orders.types";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { format } from "date-fns";

export const deliveredOrdersColumns: ColumnDef<DeliveredOrderData>[] = [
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
      if (userId.isAnonymized)
        return (
          <span className="text-muted-foreground italic">Deleted User</span>
        );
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
    accessorKey: "deliveryDate",
    header: "Delivery Date",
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
    accessorKey: "completedAt",
    header: "Completed At",
    cell: ({ row }) => {
      const date = row.original.completedAt;
      if (!date) return "-";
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
        <Link to={`/admin/my-orders/delivered/${row.original._id}`}>
          <Button variant="ghost" size="sm">
            <Eye className="h-4 w-4" />
          </Button>
        </Link>
      );
    },
  },
];
