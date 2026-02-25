import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ChartConfig } from "@/components/ui/chart";
import { stockAlertColumns } from "@/modules/dashboard/components/table/stock.alert.columns";
import {
  useStockAlertSummary,
  useStockAlertTable,
} from "@/modules/inventory/queries/inventory.queries";
import { ChartPieLabel } from "@/my-components/charts/PieChart";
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
  const {
    data: stockAlertTableData,
    isLoading: isStockLoading,
    isError: isStockError,
  } = useStockAlertTable(pageIndex, pageSize);

  const stockAlertData = [
    {
      name: "Out of Stock",
      value: pieChartAlertSummary?.outOfStockCount ?? 0,
      fill: "hsl(0, 84%, 60%)", // red
    },
    {
      name: "Low Stock",
      value: pieChartAlertSummary?.lowStockCount ?? 0,
      fill: "hsl(45, 93%, 47%)", // yellow
    },
    {
      name: "Reorder Needed",
      value: pieChartAlertSummary?.reorderNeededCount ?? 0,
      fill: "hsl(280, 87%, 65%)", // purple
    },
    {
      name: "Adequate",
      value: pieChartAlertSummary?.adequateCount ?? 0,
      fill: "hsl(142, 71%, 45%)", // green
    },
  ];

  const stockConfig = {
    value: {
      label: "Items",
    },

    "Out of Stock": {
      label: "Out of Stock",
      color: "hsl(var(--destructive))", // red
    },

    "Low Stock": {
      label: "Low Stock",
      color: "hsl(var(--warning))", // yellow
    },

    "Reorder Needed": {
      label: "Reorder Needed",
      color: "hsl(var(--secondary))", // purple
    },

    Adequate: {
      label: "Adequate",
      color: "hsl(var(--success))", // green
    },
  } satisfies ChartConfig;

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
      <div className="flex flex-col gap-24">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-lg">Inventory Status</h1>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg font-semibold text-primary">
                <MessageSquareWarningIcon className="h-16 w-16 text-primary" />
                Stock Alert
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                table={table}
                isLoading={isStockLoading}
                isError={isStockError}
                errorMessage="Failed to load stock alerts."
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
        <div className="w-1/2">
          {stockAlertData.length > 0 ? (
            <ChartPieLabel
              chartData={stockAlertData}
              chartConfig={stockConfig}
              title="Stock Alert Overview"
              description="Current inventory status"
              dataKey="value"
              nameKey="name"
              showFooter={true}
              showLegend={true}
            />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Stock Alert Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  No stock alert data available. All items have zero counts.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
