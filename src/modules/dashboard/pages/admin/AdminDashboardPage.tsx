import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { stockAlertColumns } from "@/modules/dashboard/components/table/stock.alert.columns";
import {
  useStockAlertSummary,
  useStockAlertTable,
} from "@/modules/inventory/queries/inventory.queries";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { MessageSquareWarningIcon } from "lucide-react";
import { useState } from "react";

export default function AdminDashboardPage() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const { data: pieChartAlertSummary } = useStockAlertSummary();
  const { data: stockAlertTableData } = useStockAlertTable(pageIndex, pageSize);

  const table = useReactTable({
    data: stockAlertTableData?.rows ?? [],
    columns: stockAlertColumns,
    pageCount: stockAlertTableData
      ? Math.ceil(stockAlertTableData.totalCount / pageSize)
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

  return (
    <div>
      <div></div>
      <div className="space-y-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-emerald-700">
              <MessageSquareWarningIcon className="h-16 w-16 text-emerald-600" />
              Stock Alert
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <DataTable
              table={table}
              noDataMessage={
                stockAlertTableData?.rows.length === 0
                  ? "No items found."
                  : undefined
              }
            />
            <div className="mt-4.5">
              <DataTablePagination table={table} showSelected={false} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
