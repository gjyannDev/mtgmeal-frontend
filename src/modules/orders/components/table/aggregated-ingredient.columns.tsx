import {
  convertQuantityUnit,
  formatQuantityUnit,
} from "@/modules/inventory/utils/inventory.utils";
import type { AggregatedIngredientsResponse } from "@/modules/orders/types/orders.types";
import type { ColumnDef } from "@tanstack/react-table";

export const aggregatedIngredientsColumns: ColumnDef<AggregatedIngredientsResponse>[] =
  [
    {
      accessorKey: "ingredientName",
      header: "Ingredient",
    },
    {
      accessorKey: "requiredQuantity",
      header: "Total Quantity",
      cell: (info) => {
        const quantity = info.getValue() as number;
        const unit = info.row.original.unit;
        return formatQuantityUnit(quantity, unit);
      },
    },
    {
      accessorKey: "unit",
      header: "Unit",
      cell: ({ row }) => {
        const { unit } = convertQuantityUnit(
          row.original.requiredQuantity,
          row.original.unit,
        );
        return unit;
      },
    },
  ];
