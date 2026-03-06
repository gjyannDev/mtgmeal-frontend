import type { WeeklyMenuTableData } from "@/modules/meal-plans/meal-plans.schema";
import type { ColumnDef } from "@tanstack/react-table";
import WeeklyMenuDropdown from "@/modules/meal-plans/components/dropdown/WeeklyMenuDropdown";

export const weeklyMenuColumns: ColumnDef<WeeklyMenuTableData>[] = [
  {
    accessorKey: "mealPlanName",
    header: "Meal Plan",
  },
  {
    accessorKey: "weekStart",
    header: "Start Date",
  },
  {
    accessorKey: "weekEnd",
    header: "End Date",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const value = getValue<string>();
      return value ? value.charAt(0).toUpperCase() + value.slice(1) : null;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <div onClick={(e) => e.stopPropagation()}>
        <WeeklyMenuDropdown weeklyMenu={row.original} />
      </div>
    ),
  },
];
