import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/react-table";
import type { ItemTableData } from "../../inventory.schema";
import ItemsActionDropdown from "../dropdown/ItemsActionDropdown";
import {
  CATEGORY_LABELS,
  PACKAGING_LABELS,
  STOCK_STATUS_CONFIG,
} from "@/modules/inventory/constant/inventory.constant";

export const itemColumns: ColumnDef<ItemTableData>[] = [
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: "itemName",
    header: "Item Name",
  },
  {
    accessorKey: "itemCategory",
    header: "Category",
    cell: ({ getValue }) => {
      const value = getValue<string>();
      return CATEGORY_LABELS[value] ?? value ?? "—";
    },
  },
  {
    accessorKey: "itemUnit",
    header: "Item Unit",
    cell: ({ getValue }) => {
      const value = getValue<string>();
      return PACKAGING_LABELS[value] ?? value ?? "—";
    },
  },
  {
    accessorKey: "currentStock",
    header: "Qty on Hand",
  },
  {
    accessorKey: "reorderLevel",
    header: "Reorder Level",
  },
  {
    accessorKey: "unit",
    header: "UOM",
  },
  {
    accessorKey: "stockStatus",
    header: "Stock Status",
    cell: ({ getValue }) => {
      const value = getValue<string>();
      const config = STOCK_STATUS_CONFIG[value];
      if (!config) return "—";
      return (
        <Badge
          variant="outline"
          className={cn("text-xs capitalize", config.className)}
        >
          {config.label}
        </Badge>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div onClick={(e) => e.stopPropagation()}>
        <ItemsActionDropdown item={row.original} />
      </div>
    ),
  },
];
