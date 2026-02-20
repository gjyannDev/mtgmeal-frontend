import { Badge } from "@/components/ui/badge";
import { StockRemark } from "@/modules/dashboard/components/StockRemark";
import type { StockAlertCategoryKey } from "@/modules/inventory/types/inventory.types";
import type { StockAlertTableData } from "@/modules/notifications/notification.schema";
import { cn } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/react-table";

const mapRemarkToCategory = (remark: string): StockAlertCategoryKey => {
  switch (remark) {
    case "Out of Stock":
      return "OutOfStock";
    case "Critical - Reorder Immediately":
      return "Critical";
    case "Reorder Needed":
      return "ReorderNeeded";
    case "Low Stock":
      return "LowsStock";
    case "Adequate Stock":
      return "Adequate";
    default:
      return "LowsStock";
  }
};

const PRIORITY_BADGE_STYLE: Record<string, string> = {
  critical: "bg-red-100 text-red-700 border-red-200",
  high: "bg-orange-100 text-orange-700 border-orange-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low: "bg-blue-100 text-blue-700 border-blue-200",
  good: "bg-green-100 text-green-700 border-green-200",
};

export const stockAlertColumns: ColumnDef<StockAlertTableData>[] = [
  {
    accessorKey: "itemName",
    header: "Item",
    cell: ({ row }) => (
      <span className="font-medium text-sm">{row.original.itemName}</span>
    ),
  },
  {
    id: "priority",
    header: "Priority",
    cell: ({ row }) => (
      <Badge
        variant="outline"
        className={cn(
          "text-xs capitalize",
          PRIORITY_BADGE_STYLE[row.original.priority] ?? "",
        )}
      >
        {row.original.priority}
      </Badge>
    ),
  },
  {
    accessorKey: "currentStock",
    header: "Current Stock",
    cell: ({ row }) => (
      <span className="tabular-nums text-sm">
        {row.original.currentStock} {row.original.unit}
      </span>
    ),
  },
  {
    id: "twoWeekDemand",
    header: "2-Week Demand",
    cell: ({ row }) => (
      <span className="tabular-nums text-sm">
        {row.original.twoWeekDemand > 0 ? (
          `${row.original.twoWeekDemand} ${row.original.unit}`
        ) : (
          <span className="text-gray-400">—</span>
        )}
      </span>
    ),
  },
  {
    id: "daysUntilStockout",
    header: "Days Left",
    cell: ({ row }) => {
      const days = row.original.daysUntilStockout;
      const isUrgent = days <= 7;
      return (
        <span
          className={cn(
            "tabular-nums text-sm font-medium",
            days >= 999
              ? "text-gray-400"
              : isUrgent
                ? "text-red-600"
                : "text-gray-700",
          )}
        >
          {days >= 999 ? "—" : `${days}d`}
        </span>
      );
    },
  },
  {
    id: "recommendedOrder",
    header: "Order Qty",
    cell: ({ row }) => (
      <span className="tabular-nums text-sm">
        {row.original.recommendedOrder > 0 ? (
          `${row.original.recommendedOrder} ${row.original.unit}`
        ) : (
          <span className="text-gray-400">—</span>
        )}
      </span>
    ),
  },
  {
    id: "remarks",
    header: "Status",
    cell: ({ row }) => (
      <StockRemark type={mapRemarkToCategory(row.original.remark)} />
    ),
  },
];
