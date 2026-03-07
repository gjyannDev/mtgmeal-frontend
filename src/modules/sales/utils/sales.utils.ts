import { DateTime } from "luxon";
import {
  PeriodFilter,
  type DateRange,
  type SalesTransactionsRawData,
  type SalesTransactionTableData,
} from "../types/sales.types";

/**
 * Combines the date portion from `dateSource` with the time portion from `timeSource`,
 * both converted to Asia/Manila before merging.
 */
const combineDateWithTime = (
  dateSource: string,
  timeSource: string,
): string => {
  const date = DateTime.fromISO(dateSource).setZone("Asia/Manila");
  const time = DateTime.fromISO(timeSource).setZone("Asia/Manila");
  return (
    date
      .set({
        hour: time.hour,
        minute: time.minute,
        second: time.second,
        millisecond: time.millisecond,
      })
      .toISO() ?? dateSource
  );
};

export const transformedSalesTransactionTableData = (
  data: SalesTransactionsRawData[],
): SalesTransactionTableData[] => {
  return data.map((item) => ({
    id: item._id,
    transactionId: item.transactionId ?? "—",
    invoiceNumber: item.invoiceNumber ?? "—",
    paymentReferenceNumber: item.paymentId ?? "—",
    mealPlanName: item.mealPlanName ?? "—",
    paymentMethod: item.paymentMethodUsed,
    transactionDate: combineDateWithTime(
      item.transactionDate ?? item.createdAt,
      item.createdAt,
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
 * Format ISO datetime string to display format with time (e.g., "January 27, 2026 02:30 PM")
 * Converts from the source timezone (e.g. UTC "Z") to Asia/Manila for display.
 */
export const formatDateTimeToDisplay = (isoDate: string): string => {
  if (!isoDate) return "—";
  const dt = DateTime.fromISO(isoDate).setZone("Asia/Manila");
  return dt.isValid ? dt.toFormat("LLLL dd, yyyy hh:mm a") : "—";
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

export const statusLabel = (status: string) => {
  switch (status) {
    case "succeeded":
      return "Paid";
    case "awaiting_payment_method":
      return "Awaiting Payment";
    case "processing":
      return "Processing";
    case "failed":
      return "Failed";
    default:
      return status;
  }
};
