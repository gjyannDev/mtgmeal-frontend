import { Helmet } from "react-helmet-async";
import { ReportsCard } from "@/modules/sales/components/cards/ReportsCard";
import { useGetSalesAnalytics } from "@/modules/sales/queries/sales.queries";
import {
  AnalyticsFilterSchema,
  type AnalyticsFilterValueTypes,
} from "@/modules/sales/sales.schema";
import { PeriodFilter } from "@/modules/sales/types/sales.types";
import {
  formatDateToDisplay,
  getDateRangeFromPeriod,
  parseDateToISO,
} from "@/modules/sales/utils/sales.utils";
import { ChartBarLabel } from "@/my-components/charts/BarChartLineLable";
import { ChartPieDonutActive } from "@/my-components/charts/DonutPieChart";
import { ChartLineLabel } from "@/my-components/charts/LabelLIneChart";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { SelectField } from "@/my-components/form/SelectField";
import { mapToChartData } from "@/utils/chart-helper.utils";
import { reportDurationOptions } from "@/utils/select-options.utils";
import { formatCurrencyAmount } from "@/utils/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Calculator,
  CreditCard,
  RefreshCcw,
  RotateCcw,
  SquareDivide,
  TrendingUp,
} from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";

export default function SalesReportPage() {
  const form = useForm<AnalyticsFilterValueTypes>({
    resolver: zodResolver(AnalyticsFilterSchema),
    defaultValues: {
      reportDuration: PeriodFilter.ThisMonth,
    },
  });

  const {
    control,
    formState: { errors },
    setValue,
  } = form;

  const reportDuration = useWatch({ control, name: "reportDuration" });
  const startDate = useWatch({ control, name: "startDate" });
  const endDate = useWatch({ control, name: "endDate" });

  useEffect(() => {
    if (reportDuration) {
      const dateRange = getDateRangeFromPeriod(reportDuration);
      if (dateRange) {
        setValue("startDate", formatDateToDisplay(dateRange.startDate));
        setValue("endDate", formatDateToDisplay(dateRange.endDate));
      } else {
        setValue("startDate", "");
        setValue("endDate", "");
      }
    }
  }, [reportDuration, setValue]);

  const queryParams = useMemo(() => {
    const periodDateRange = reportDuration
      ? getDateRangeFromPeriod(reportDuration)
      : null;

    const currentStartISO = startDate ? parseDateToISO(startDate) : "";
    const currentEndISO = endDate ? parseDateToISO(endDate) : "";

    const isCustomDates =
      periodDateRange &&
      (currentStartISO !== periodDateRange.startDate ||
        currentEndISO !== periodDateRange.endDate);

    if (isCustomDates && currentStartISO && currentEndISO) {
      return {
        startDate: currentStartISO,
        endDate: currentEndISO,
      };
    }

    return {
      period: reportDuration || PeriodFilter.AllTime,
    };
  }, [reportDuration, startDate, endDate]);

  const {
    data: analyticsData,
    isLoading,
    isError,
  } = useGetSalesAnalytics(queryParams);

  const dailySalesChartData = mapToChartData(analyticsData?.dailySales ?? [], {
    nameKey: "_id",
    valueKey: "totalAmount",
    valueFormatter: (val) => Number(val) / 100,
  });

  const topMealPlansChartData = mapToChartData(
    analyticsData?.topMealPlans ?? [],
    {
      nameKey: "_id",
      valueKey: "totalRevenue",
      valueFormatter: (val) => Number(val) / 100,
    },
  );

  const activeCustomersChartData = mapToChartData(
    analyticsData?.mostActiveCustomers ?? [],
    {
      nameKey: "_id",
      valueKey: "totalSpent",
      valueFormatter: (val) => Number(val) / 100,
    },
  );

  return (
    <div className="flex flex-col gap-8">
      <Helmet>
        <title>Sales Report | MTG Meal</title>
      </Helmet>

      {/* Filters */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:gap-4 md:justify-between">
          <div className="w-full sm:w-[296px]">
            <SelectField
              name="reportDuration"
              label="Report Duration"
              control={control}
              placeholder="Select period"
              options={reportDurationOptions}
              error={errors.reportDuration?.message}
              fullWidth
              isClearable
            />
          </div>

          <div className="flex gap-3 w-full sm:w-auto">
            <div className="flex-1 sm:flex-none">
              <p className="text-sm font-display font-bold text-black-secondary mb-1">
                Start Date
              </p>
              <DateSelectField
                control={control}
                name="startDate"
                error={errors.startDate?.message}
              />
            </div>

            <div className="flex-1 sm:flex-none">
              <p className="text-sm font-display font-bold text-black-secondary mb-1">
                End Date
              </p>
              <DateSelectField
                control={control}
                name="endDate"
                error={errors.endDate?.message}
              />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-16 sm:grid-cols-2 lg:grid-cols-3">
          <ReportsCard
            label="Total Revenue"
            value={formatCurrencyAmount(
              analyticsData?.totalRevenue.totalRevenue ?? 0,
            )}
            icon={CreditCard}
          />
          <ReportsCard
            label="Total Transactions"
            value={analyticsData?.totalRevenue.totalTransactions ?? 0}
            icon={Calculator}
          />
          <ReportsCard
            label="Average Order Value"
            value={formatCurrencyAmount(
              analyticsData?.totalRevenue.averageOrderValue ?? 0,
            )}
            icon={SquareDivide}
          />
          <ReportsCard
            label="Total Refunds"
            value={formatCurrencyAmount(
              analyticsData?.totalRevenue.totalRefunds ?? 0,
            )}
            icon={RefreshCcw}
          />
          <ReportsCard
            label="Refund Count"
            value={analyticsData?.totalRevenue.totalRefundCount ?? 0}
            icon={RotateCcw}
          />
          <ReportsCard
            label="Net Revenue"
            value={formatCurrencyAmount(
              analyticsData?.totalRevenue.netRevenue ?? 0,
            )}
            icon={TrendingUp}
          />
        </div>
      </div>

      {/* Charts */}
      <div className="flex flex-col gap-6 mt-6">
        <ChartLineLabel
          chartData={dailySalesChartData}
          chartConfig={{
            value: { label: "Revenue (₱)", color: "hsl(142, 71%, 45%)" },
          }}
          dataKey="value"
          xAxisKey="name"
          title="Daily Sales"
          description="Revenue over time"
          className="w-full"
          xAxisFormatter={(date) => {
            const d = new Date(date);
            return d.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            });
          }}
          height={250}
          isLoading={isLoading}
          isError={isError}
          errorMessage="Failed to load daily sales data."
          noDataMessage="No sales data for the selected period."
        />

        <div className="flex flex-col gap-16 lg:flex-row">
          <div className="w-full lg:w-1/2">
            <ChartBarLabel
              chartData={topMealPlansChartData}
              chartConfig={{
                value: { label: "Sales", color: "hsl(142, 71%, 45%)" },
              }}
              dataKey="value"
              xAxisKey="name"
              title="Top Meal Plans"
              height={300}
              isLoading={isLoading}
              isError={isError}
              errorMessage="Failed to load top meal plans data."
              noDataMessage="No meal plan sales data for the selected period."
            />
          </div>
          <div className="w-full lg:w-1/2">
            <ChartPieDonutActive
              chartData={activeCustomersChartData}
              chartConfig={{ value: { label: "Value" } }}
              dataKey="value"
              nameKey="name"
              title="Top Customer"
              maxHeight="262px"
              showFooter={true}
              footerDescription="Showing the most active customers."
              isLoading={isLoading}
              isError={isError}
              errorMessage="Failed to load customer data."
              noDataMessage="No active customer data for the selected period."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
