import { GripVertical, MapPin, Phone, User } from "lucide-react";
import type { DeliveryTask } from "@/modules/delivery/types/delivery-board.types";
import { cn } from "@/lib/utils";

type SortableTaskItemProps = {
  task: DeliveryTask;
  index: number;
  isSelected?: boolean;
  onClick?: () => void;
};

export default function SortableTaskItem({
  task,
  index,
  isSelected = false,
  onClick,
}: SortableTaskItemProps) {
  // Get address display string
  const getAddressInfo = () => {
    if (typeof task.addressId === "object" && task.addressId) {
      const addr = task.addressId as {
        fullName?: string;
        line1?: string;
        city?: string;
        phone?: string;
      };
      return {
        name: addr.fullName || "Unknown Customer",
        address: `${addr.line1 || ""}, ${addr.city || ""}`.trim(),
        phone: addr.phone,
      };
    }
    return {
      name: task.customerName || "Unknown Customer",
      address: task.addressLine || "No address",
      phone: null,
    };
  };

  const addressInfo = getAddressInfo();

  // Status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "assigned":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "out_for_delivery":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div
      className={cn(
        "group flex items-start gap-3 p-3 bg-white border rounded-lg cursor-pointer transition-all",
        isSelected
          ? "border-primary ring-2 ring-primary/20 bg-primary/5"
          : "border-border hover:border-primary/50 hover:shadow-sm",
      )}
      onClick={onClick}
    >
      {/* Drag Handle */}
      <button className="drag-handle shrink-0 cursor-grab active:cursor-grabbing p-1 -ml-1 text-muted-foreground hover:text-foreground">
        <GripVertical className="h-5 w-5" />
      </button>

      {/* Sequence Number */}
      <div
        className={cn(
          "shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
          isSelected
            ? "bg-primary text-primary-foreground"
            : "bg-blue-500 text-white",
        )}
      >
        {task.routeSequence ?? index + 1}
      </div>

      {/* Task Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-muted-foreground shrink-0" />
          <span className="font-medium text-sm truncate">
            {addressInfo.name}
          </span>
        </div>

        <div className="flex items-start gap-2 mt-1">
          <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
          <span className="text-xs text-muted-foreground line-clamp-2">
            {addressInfo.address}
          </span>
        </div>

        {addressInfo.phone && (
          <div className="flex items-center gap-2 mt-1">
            <Phone className="h-3 w-3 text-muted-foreground shrink-0" />
            <span className="text-xs text-muted-foreground">
              {addressInfo.phone}
            </span>
          </div>
        )}

        {/* Meal plan info */}
        {task.mealPlanName && (
          <div className="mt-2 text-xs text-muted-foreground">
            {task.mealPlanName}
            {task.mealsPerDay && ` • ${task.mealsPerDay} meals/day`}
            {task.calories && ` • ${task.calories} cal`}
          </div>
        )}

        {/* Bottom row: status and orders count */}
        <div className="flex items-center justify-between mt-2">
          <span
            className={cn(
              "text-xs px-2 py-0.5 rounded-full border",
              getStatusColor(task.taskStatus),
            )}
          >
            {task.taskStatus.replace(/_/g, " ")}
          </span>
          <span className="text-xs text-muted-foreground">
            {task.orderIds?.length || 0} order(s)
          </span>
        </div>
      </div>
    </div>
  );
}
