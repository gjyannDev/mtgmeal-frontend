import MealCategoryActionDropdown from "@/modules/inventory/components/dropdown/MealCategoryActionDropdown";
import type { MealCategoryTableData } from "@/modules/inventory/inventory.schema";
import type { ColumnDef } from "@tanstack/react-table";

export const mealCategoryColumns: ColumnDef<MealCategoryTableData>[] = [
  {
    accessorKey: "name",
    header: "Category Name",
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "createdAt",
    header: "Date Created",
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <MealCategoryActionDropdown mealCategory={row.original} />
    ),
  },
];
