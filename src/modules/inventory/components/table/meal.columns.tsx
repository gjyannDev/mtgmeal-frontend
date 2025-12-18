import type { MealTableData } from "@/modules/inventory/inventory.schema";
import type { ColumnDef } from "@tanstack/react-table";

export const mealColumns: ColumnDef<MealTableData>[] = [
  {
    accessorKey: "mealName",
    header: "Meal Name",
  },
  {
    accessorKey: "mealCategoryName",
    header: "Meal Category",
  },
  {
    accessorKey: "createdAt",
    header: "Date Created",
  },
];
