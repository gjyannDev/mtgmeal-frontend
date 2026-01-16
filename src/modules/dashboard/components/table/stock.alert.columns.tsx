import { StockRemark } from "@/modules/dashboard/components/StockRemark";
import type { StockAlertCategoryKey } from "@/modules/inventory/types/inventory.types";
import type { StockAlertTableData } from "@/modules/notifications/notification.schema";
import type { ColumnDef } from "@tanstack/react-table";

const mapRemarkToCategory = (remark: string): StockAlertCategoryKey => {
  const remarkLower = remark.toLowerCase();
  if (remarkLower.includes("out of stock")) return "OutOfStock";
  if (remarkLower.includes("critical")) return "Critical";
  if (remarkLower.includes("reorder")) return "ReorderNeeded";
  if (remarkLower.includes("adequate")) return "Adequate";
  return "LowsStock";
};

export const stockAlertColumns: ColumnDef<StockAlertTableData>[] = [
  {
    accessorKey: "itemName",
    header: "Description",
  },
  {
    accessorKey: "currentStock",
    header: "Current Stock",
  },
  {
    accessorKey: "stockPercentage",
    header: "Status",
  },
  {
    id: "remarks",
    header: "Remarks",
    cell: ({ row }) => (
      <StockRemark type={mapRemarkToCategory(row.original.remark)} />
    ),
  },
];
