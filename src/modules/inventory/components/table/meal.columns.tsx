import MealActionDropdown from "@/modules/inventory/components/dropdown/MealActionDropdown";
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
  {
    id: "actions",
    cell: ({ row }) => <MealActionDropdown meal={row.original} />,
  },
];
