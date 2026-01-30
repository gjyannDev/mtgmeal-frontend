import { DateTime } from "luxon";
import {
  PeriodFilter,
  type DateRange,
  type SalesTransactionsRawData,
  type SalesTransactionTableData,
} from "../types/sales.types";

export const transformedSalesTransactionTableData = (
  data: SalesTransactionsRawData[],
): SalesTransactionTableData[] => {
  return data.map((item) => ({
    id: item._id,
    mealPlanName: item.mealPlanName ?? "—",
    paymentMethod: item.paymentMethodUsed,
    transactionDate: formatDateToDisplay(
      // ensure ISO string
      typeof item.transactionDate === "string"
        ? item.transactionDate
        : item.transactionDate.toISOString(),
    ),
    customerName: item.customerName ?? "—",
    customerEmail: item.customerEmail,
    status: item.status,
    amount: item.amount,
  }));
};

/**
 * Calculate date range based on period filter
 * Returns ISO date strings (YYYY-MM-DD)
 */
export const getDateRangeFromPeriod = (
  period: PeriodFilter,
): DateRange | null => {
  const now = DateTime.now().setZone("Asia/Manila");

  switch (period) {
    case PeriodFilter.ThisWeek: {
      // Start of week (Monday)
      const startOfWeek = now.startOf("week");
      return {
        startDate: startOfWeek.toISODate() ?? "",
        endDate: now.endOf("week").toISODate() ?? "",
      };
    }
    case PeriodFilter.ThisMonth: {
      const startOfMonth = now.startOf("month");
      return {
        startDate: startOfMonth.toISODate() ?? "",
        endDate: now.endOf("month").toISODate() ?? "",
      };
    }
    case PeriodFilter.ThisYear: {
      const startOfYear = now.startOf("year");
      return {
        startDate: startOfYear.toISODate() ?? "",
        endDate: now.endOf("year").toISODate() ?? "",
      };
    }
    case PeriodFilter.AllTime:
    default:
      return null;
  }
};

/**
 * Format ISO date string to display format (e.g., "January 27, 2026")
 */
export const formatDateToDisplay = (isoDate: string): string => {
  const dt = DateTime.fromISO(isoDate, { zone: "Asia/Manila" });
  return dt.toFormat("LLLL dd, yyyy");
};

/**
 * Parse display date back to ISO format
 */
export const parseDateToISO = (displayDate: string): string => {
  const dt = DateTime.fromFormat(displayDate, "LLLL dd, yyyy", {
    zone: "Asia/Manila",
  });
  return dt.toISODate() ?? "";
};
