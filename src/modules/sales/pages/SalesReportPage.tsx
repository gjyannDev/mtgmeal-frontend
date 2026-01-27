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
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { SelectField } from "@/my-components/form/SelectField";
import { reportDurationOptions } from "@/utils/select-options.utils";
import { zodResolver } from "@hookform/resolvers/zod";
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

  // Watch for report duration changes
  const reportDuration = useWatch({ control, name: "reportDuration" });
  const startDate = useWatch({ control, name: "startDate" });
  const endDate = useWatch({ control, name: "endDate" });

  // Auto-update dates when period changes
  useEffect(() => {
    if (reportDuration) {
      const dateRange = getDateRangeFromPeriod(reportDuration);
      if (dateRange) {
        setValue("startDate", formatDateToDisplay(dateRange.startDate));
        setValue("endDate", formatDateToDisplay(dateRange.endDate));
      } else {
        // All time - clear dates
        setValue("startDate", "");
        setValue("endDate", "");
      }
    }
  }, [reportDuration, setValue]);

  // Build query params
  const queryParams = useMemo(() => {
    // If custom dates are set (different from period default), use them
    const periodDateRange = reportDuration
      ? getDateRangeFromPeriod(reportDuration)
      : null;

    const currentStartISO = startDate ? parseDateToISO(startDate) : "";
    const currentEndISO = endDate ? parseDateToISO(endDate) : "";

    // Check if dates are custom (different from period defaults)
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

  // Fetch analytics data
  const { data: analyticsData, isLoading } = useGetSalesAnalytics(queryParams);

  return (
    <div>
      <div className="flex flex-row gap-4">
        <SelectField
          name="reportDuration"
          label="Report Duration"
          control={control}
          placeholder="Select period"
          options={reportDurationOptions}
          error={errors.reportDuration?.message}
          width="w-[188px]"
          isClearable
        />
        <div className="flex gap-4 items-end">
          <div className="flex flex-col">
            <p className="text-sm font-display font-bold text-black-secondary">
              Start Date
            </p>
            <DateSelectField
              control={control}
              name="startDate"
              error={errors.startDate?.message}
            />
          </div>
          <div className="flex flex-col">
            <p className="text-sm font-display font-bold text-black-secondary">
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

      {/* Display analytics data */}
      {isLoading && <p className="mt-4">Loading analytics...</p>}

      {analyticsData && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Revenue Card */}
          <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
            <p className="text-2xl font-bold">
              ₱{analyticsData.totalRevenue.totalRevenue.toLocaleString()}
            </p>
            <p className="text-sm text-gray-500">
              {analyticsData.totalRevenue.totalTransactions} transactions
            </p>
          </div>

          {/* Top Meal Plans */}
          <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">
              Top Meal Plans
            </h3>
            <ul className="mt-2 space-y-1">
              {analyticsData.topMealPlans.map((plan) => (
                <li key={plan._id} className="text-sm">
                  {plan._id}: {plan.count} orders
                </li>
              ))}
            </ul>
          </div>

          {/* Most Active Customers */}
          <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">
              Most Active Customers
            </h3>
            <ul className="mt-2 space-y-1">
              {analyticsData.mostActiveCustomers.map((customer) => (
                <li key={customer._id} className="text-sm">
                  {customer._id}: {customer.totalTransactions} orders
                </li>
              ))}
            </ul>
          </div>

          {/* Daily Sales Count */}
          <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">
              Daily Sales Data
            </h3>
            <p className="text-2xl font-bold">
              {analyticsData.dailySales.length} days
            </p>
            <p className="text-sm text-gray-500">with transactions</p>
          </div>
        </div>
      )}
    </div>
  );
}
