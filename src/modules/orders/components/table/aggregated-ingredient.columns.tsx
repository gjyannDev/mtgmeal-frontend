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
      cell: ({ getValue }) => {
        const value = getValue() as number;
        return value.toFixed(2);
      },
    },
    {
      accessorKey: "unit",
      header: "Unit",
    },
  ];
