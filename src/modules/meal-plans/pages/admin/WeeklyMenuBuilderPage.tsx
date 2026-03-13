import { Button } from "@/components/ui/button";
import { navigate } from "@/lib/navigation";
import { weeklyMenuColumns } from "@/modules/meal-plans/components/table/weekly.menu.columns";
import { useGetWeeklyMenuTableData } from "@/modules/meal-plans/queries/meal.plan.queries";
import { useAuthUser } from "@/modules/user/queries/user.queries";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import WeeklyMenuDetailDialog from "@/modules/meal-plans/components/dialog/WeeklyMenuDetailDialog";
import type { WeeklyMenuTableData } from "@/modules/meal-plans/meal-plans.schema";

export default function WeeklyMenuBuilderPage() {
  const { data: authUser } = useAuthUser();
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [selectedMenuId, setSelectedMenuId] = useState<string | null>(null);

  const {
    data: weeklyMenuData,
    isLoading: isMenuLoading,
    isError: isMenuError,
  } = useGetWeeklyMenuTableData({
    pageIndex,
    pageSize,
  });

  const table = useReactTable({
    data: weeklyMenuData?.rows ?? [],
    columns: weeklyMenuColumns,
    pageCount: weeklyMenuData
      ? Math.ceil(weeklyMenuData.totalCount / pageSize)
      : 0,
    state: { columnFilters, pagination: { pageIndex, pageSize } },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      setPageIndex(newState.pageIndex);
      setPageSize(newState.pageSize);
    },
  });

  const handleRowClick = (row: WeeklyMenuTableData) => {
    setSelectedMenuId(row._id);
  };

  return (
    <section className="flex flex-col gap-24">
      <div className="flex justify-between items-center">
        <div></div>
        <Button
          variant="default"
          size="sm"
          onClick={() => {
            const basePath =
              authUser?.role === "kitchen" ? "/kitchen" : "/admin";
            navigate(`${basePath}/weekly-menu-builder/create-menu`);
          }}
        >
          <PlusIcon className="mr-2 h-4 w-4" />
          New Weekly Menu
        </Button>
      </div>

      <div className="space-y-3">
        <DataTable
          table={table}
          isLoading={isMenuLoading}
          isError={isMenuError}
          errorMessage="Failed to load weekly menus."
          noDataMessage={
            weeklyMenuData?.rows.length === 0
              ? "No weekly menu found."
              : undefined
          }
          onRowClick={handleRowClick}
        />
        <DataTablePagination table={table} showSelected={false} />
      </div>

      <WeeklyMenuDetailDialog
        menuId={selectedMenuId}
        open={selectedMenuId !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedMenuId(null);
        }}
      />
    </section>
  );
}
