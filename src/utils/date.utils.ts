import { DateTime } from "luxon";

export function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

export const formatDateMMDDYYYY = (
  value: Date | string | undefined | null
): string => {
  if (!value) return "—";
  const date = value instanceof Date ? value : new Date(value);
  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
};

export const toISODate = (dateStr?: string): string => {
  if (!dateStr) {
    // fallback to today
    return new Date().toISOString().slice(0, 10);
  }

  const d = new Date(dateStr);
  if (isNaN(d.getTime())) {
    throw new Error(`Invalid date format: ${dateStr}`);
  }

  // return YYYY-MM-DD
  return d.toISOString().split("T")[0];
};

export function formatToShortDateLuxon(input: string, addDays = 0): string {
  const dt = DateTime.fromFormat(input, "LLLL dd, yyyy", {
    zone: "Asia/Manila",
  });

  if (!dt.isValid) return "";

  const adjusted = dt.plus({ days: addDays });

  return adjusted.toFormat("ccc, LLL dd");
}

export function getCurrentFormattedDate(
  format = "LLLL dd, yyyy",
  zone = "Asia/Manila"
): string {
  return DateTime.now().setZone(zone).toFormat(format);
}
