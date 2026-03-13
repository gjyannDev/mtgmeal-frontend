import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { stockAlertColumns } from "@/modules/dashboard/components/table/stock.alert.columns";
import {
  useStockAlertSummary,
  useStockAlertTable,
  useDownloadStockStatusReport,
} from "@/modules/inventory/queries/inventory.queries";
import { useGeneratePurchaseRequest } from "@/modules/inventory/queries/purchase-request.queries";
import { useGetCancellationRequests } from "@/modules/orders/queries/orders.queries";
import { useGetSalesAnalytics } from "@/modules/sales/queries/sales.queries";
import { PeriodFilter } from "@/modules/sales/types/sales.types";
import { useGetCustomerStats } from "@/modules/user/queries/customer-feedback.queries";
import { useAuthUser } from "@/modules/user/queries/user.queries";
import { ChartBarLabel } from "@/my-components/charts/BarChartLineLable";
import { ChartPieLabel } from "@/my-components/charts/PieChart";
import { StatCard } from "@/my-components/cards/StatCard";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import {
  AlertTriangle,
  ClipboardList,
  FileDown,
  MessageSquareWarningIcon,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatCurrencyAmount } from "@/utils/utils";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { GeneratingOverlay } from "@/my-components/ui/generating-overlay";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import {
  stockConfig,
  topMealPlansConfig,
} from "@/modules/dashboard/config/dashboard.chart.config";

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { data: authUser } = useAuthUser();
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [isDownloadReportConfirmOpen, setIsDownloadReportConfirmOpen] =
    useState(false);
  const [isGeneratePRConfirmOpen, setIsGeneratePRConfirmOpen] = useState(false);

  const generatePR = useGeneratePurchaseRequest();
  const downloadReport = useDownloadStockStatusReport();
  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Purchase Request",
  });

  const {
    data: salesAnalytics,
    isLoading: isSalesLoading,
    isError: isSalesError,
  } = useGetSalesAnalytics({ period: PeriodFilter.ThisMonth });

  const {
    data: customerStats,
    isLoading: isCustomerStatsLoading,
    isError: isCustomerStatsError,
  } = useGetCustomerStats();

  const {
    data: pendingCancellations,
    isLoading: isPendingCancellationsLoading,
    isError: isPendingCancellationsError,
  } = useGetCancellationRequests({
    status: "pending",
    pageIndex: 0,
    pageSize: 1,
  });

  const {
    data: pieChartAlertSummary,
    isLoading: isPieLoading,
    isError: isPieError,
  } = useStockAlertSummary();
  const {
    data: stockAlertTableData,
    isLoading: isStockLoading,
    isError: isStockError,
  } = useStockAlertTable(pageIndex, pageSize);

  const topMealPlanColors = [
    "hsl(142, 71%, 45%)",
    "hsl(217, 91%, 60%)",
    "hsl(280, 87%, 65%)",
    "hsl(25, 95%, 53%)",
    "hsl(0, 84%, 60%)",
    "hsl(190, 90%, 50%)",
    "hsl(45, 93%, 47%)",
    "hsl(330, 80%, 60%)",
  ];

  const topMealPlansData = (salesAnalytics?.topMealPlans ?? []).map((p, i) => ({
    name: p._id,
    revenue: p.totalRevenue / 100,
    fill: topMealPlanColors[i % topMealPlanColors.length],
  }));

  const stockAlertData = [
    {
      name: "Out of Stock",
      value: pieChartAlertSummary?.outOfStockCount ?? 0,
      fill: "hsl(0, 84%, 60%)", // red
    },
    {
      name: "Critical",
      value: pieChartAlertSummary?.criticalCount ?? 0,
      fill: "hsl(25, 95%, 53%)", // orange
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
      <GeneratingOverlay
        isGenerating={generatePR.isPending || downloadReport.isPending}
        message={
          downloadReport.isPending
            ? "Generating Report..."
            : "Generating Purchase Request..."
        }
        description="Please wait, this may take a moment."
      />
      <Helmet>
        <title>Dashboard | MTG Meal</title>
      </Helmet>
      <div></div>
      <div className="flex flex-col gap-24">
        {/* ===== STAT CARDS ===== */}
        {authUser?.role === "admin" && (
          <div className="grid grid-cols-2 gap-12 lg:grid-cols-4">
            <StatCard
              title="Net Revenue (This Month)"
              value={`₱${formatCurrencyAmount(salesAnalytics?.totalRevenue.netRevenue ?? 0)}`}
              icon={TrendingUp}
              iconClassName="text-green-600"
              isLoading={isSalesLoading}
              isError={isSalesError}
            />
            <StatCard
              title="Total Transactions (This Month)"
              value={salesAnalytics?.totalRevenue.totalTransactions ?? 0}
              icon={ShoppingBag}
              iconClassName="text-primary"
              isLoading={isSalesLoading}
              isError={isSalesError}
            />
            <StatCard
              title="Active Subscriptions"
              value={customerStats?.activeSubscriptions ?? 0}
              icon={Users}
              iconClassName="text-blue-600"
              isLoading={isCustomerStatsLoading}
              isError={isCustomerStatsError}
            />
            <StatCard
              title="Pending Cancellations"
              value={pendingCancellations?.totalCount ?? 0}
              icon={AlertTriangle}
              iconClassName="text-destructive"
              isLoading={isPendingCancellationsLoading}
              isError={isPendingCancellationsError}
            />
          </div>
        )}
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-lg">Inventory Status</h1>
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="flex items-center gap-2 text-lg font-semibold text-primary">
                <MessageSquareWarningIcon className="h-5 w-5 text-primary" />
                Stock Alert
              </CardTitle>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full sm:w-auto"
                  onClick={() => setIsDownloadReportConfirmOpen(true)}
                  disabled={
                    downloadReport.isPending ||
                    !stockAlertTableData?.rows?.length
                  }
                >
                  <FileDown className="mr-1 h-4 w-4" />
                  {downloadReport.isPending
                    ? "Generating..."
                    : "Stock Status Report"}
                </Button>

                <Button
                  size="sm"
                  className="w-full sm:w-auto"
                  onClick={() => setIsGeneratePRConfirmOpen(true)}
                  disabled={
                    generatePR.isPending || !stockAlertTableData?.rows?.length
                  }
                >
                  <ClipboardList className="mr-1 h-4 w-4" />
                  {generatePR.isPending
                    ? "Generating..."
                    : "Generate Purchase Request"}
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    const basePath =
                      authUser?.role === "kitchen" ? "/kitchen" : "/admin";
                    navigate(`${basePath}/inventory/purchase-requests`);
                  }}
                  disabled={!stockAlertTableData?.rows?.length}
                >
                  View All PRs
                </Button>
              </div>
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
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <ChartPieLabel
            chartData={stockAlertData}
            chartConfig={stockConfig}
            title="Stock Alert Overview"
            description="Current inventory status"
            dataKey="value"
            nameKey="name"
            showFooter={true}
            showLegend={true}
            isLoading={isPieLoading}
            isError={isPieError}
            errorMessage="Failed to load stock alert data."
            noDataMessage="No stock alert data available."
          />
          <ChartBarLabel
            chartData={topMealPlansData}
            chartConfig={topMealPlansConfig}
            dataKey="revenue"
            xAxisKey="name"
            title="Top Meal Plans by Revenue"
            description="This month's best-selling plans"
            xAxisFormatter={(val) =>
              val.length > 12 ? `${val.slice(0, 12)}…` : val
            }
            showLabel={false}
            isLoading={isSalesLoading}
            isError={isSalesError}
            errorMessage="Failed to load meal plan revenue."
            noDataMessage="No meal plan sales data available."
          />
        </div>
      </div>

      <CustomDialog
        open={isDownloadReportConfirmOpen}
        onOpenChange={setIsDownloadReportConfirmOpen}
        title="Download Stock Status Report?"
        description="This will generate and download the current stock status report."
        confirmText="Download"
        cancelText="Cancel"
        variant="default"
        onConfirm={() => {
          setIsDownloadReportConfirmOpen(false);
          downloadReport.mutate(undefined, { onError: () => {} });
        }}
      />

      <CustomDialog
        open={isGeneratePRConfirmOpen}
        onOpenChange={setIsGeneratePRConfirmOpen}
        title="Generate Purchase Request?"
        description="This will create a new purchase request based on current stock alerts."
        confirmText="Generate"
        cancelText="Cancel"
        variant="default"
        onConfirm={() => {
          setIsGeneratePRConfirmOpen(false);
          generatePR.mutate(
            {},
            buildCallbacks("create", "Purchase Request", {
              onSuccess: () => {
                const basePath =
                  authUser?.role === "kitchen" ? "/kitchen" : "/admin";
                navigate(`${basePath}/inventory/purchase-requests`);
              },
            }),
          );
        }}
      />
    </div>
  );
}
