import type { ColumnDef } from "@tanstack/react-table";
import type { DeliveryTask } from "@/modules/delivery/types/delivery-board.types";
import { cn } from "@/lib/utils";
import { MapPin, User, Package } from "lucide-react";

// Helper to get address info from task
const getAddressInfo = (task: DeliveryTask) => {
  if (typeof task.addressId === "object" && task.addressId) {
    const addr = task.addressId as {
      fullName?: string;
      line1?: string;
      city?: string;
    };
    return {
      name: addr.fullName || task.customerName || "Unknown Customer",
      address:
        `${addr.line1 || ""}, ${addr.city || ""}`.trim() ||
        task.addressLine ||
        "No address",
    };
  }
  return {
    name: task.customerName || "Unknown Customer",
    address: task.addressLine || "No address",
  };
};

// Status badge color
const getStatusColor = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "assigned":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "out_for_delivery":
      return "bg-purple-100 text-purple-800 border-purple-200";
    case "completed":
      return "bg-green-100 text-green-800 border-green-200";
    case "cancelled":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export const routeOptimizerColumns: ColumnDef<DeliveryTask>[] = [
  {
    id: "sequence",
    header: "#",
    size: 50,
    cell: ({ row }) => {
      const task = row.original;
      return (
        <div className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">
          {task.routeSequence ?? row.index + 1}
        </div>
      );
    },
  },
  {
    id: "customer",
    header: "Customer",
    size: 180,
    cell: ({ row }) => {
      const task = row.original;
      const addressInfo = getAddressInfo(task);
      return (
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-muted-foreground shrink-0" />
          <span className="font-medium text-sm truncate">
            {addressInfo.name}
          </span>
        </div>
      );
    },
  },
  {
    id: "address",
    header: "Address",
    cell: ({ row }) => {
      const task = row.original;
      const addressInfo = getAddressInfo(task);
      return (
        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
          <span className="text-sm text-muted-foreground line-clamp-2">
            {addressInfo.address}
          </span>
        </div>
      );
    },
  },
  {
    id: "mealPlan",
    header: "Meal Plan",
    size: 150,
    cell: ({ row }) => {
      const task = row.original;
      if (!task.mealPlanName) {
        return <span className="text-muted-foreground text-sm">-</span>;
      }
      return (
        <div className="text-sm">
          <span className="font-medium">{task.mealPlanName}</span>
          {task.mealsPerDay && (
            <span className="text-muted-foreground ml-1">
              • {task.mealsPerDay} meals
            </span>
          )}
        </div>
      );
    },
  },
  {
    id: "orders",
    header: "Orders",
    size: 80,
    cell: ({ row }) => {
      const task = row.original;
      return (
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Package className="h-4 w-4" />
          <span>{task.orderIds?.length || 0}</span>
        </div>
      );
    },
  },
  {
    id: "status",
    header: "Status",
    size: 120,
    cell: ({ row }) => {
      const task = row.original;
      return (
        <span
          className={cn(
            "text-xs px-2 py-1 rounded-full border whitespace-nowrap",
            getStatusColor(task.taskStatus),
          )}
        >
          {task.taskStatus.replace(/_/g, " ")}
        </span>
      );
    },
  },
];
