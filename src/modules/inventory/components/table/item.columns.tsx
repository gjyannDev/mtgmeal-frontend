import type { ColumnDef } from "@tanstack/react-table";
import type { ItemTableData } from "../../inventory.schema";
import ItemsActionDropdown from "../dropdown/ItemsActionDropdown";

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
    accessorKey: "reorderLevel",
    header: "Reorder Level",
  },
  {
    accessorKey: "currentStock",
    header: "Quantity",
  },
  {
    accessorKey: "unit",
    header: "Item Unit",
  },
  {
    accessorKey: "itemCategory",
    header: "Category",
  },
  {
    id: "actions",
    cell: ({ row }) => <ItemsActionDropdown item={row.original} />,
  },
];
