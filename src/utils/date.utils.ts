import { DateTime } from "luxon";
import z from "zod";

export function formatDate(date: Date | string | undefined) {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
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

export const formatDateMMDDYYYY = (value: string): string => {
  if (!value) return "—";
  const dt = DateTime.fromISO(value);

  return dt.toFormat("LLLL dd, yyyy");
};

export const toISODate = (dateStr?: string): string => {
  if (!dateStr) {
    const today = DateTime.now().setZone("Asia/Manila").toISODate();
    if (!today) return new Date().toISOString().slice(0, 10);
    return today;
  }

  // Try parsing as ISO in Manila zone first (handles YYYY-MM-DD and ISO strings)
  let dt = DateTime.fromISO(dateStr, { zone: "Asia/Manila" });
  if (!dt.isValid) {
    // Fallback: try parsing as JS Date then convert to Manila zone
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) {
      throw new Error(`Invalid date format: ${dateStr}`);
    }
    dt = DateTime.fromJSDate(d).setZone("Asia/Manila");
  }

  const iso = dt.toISODate();
  if (!iso) throw new Error(`Invalid date format: ${dateStr}`);
  return iso;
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
  zone = "Asia/Manila",
): string {
  return DateTime.now().setZone(zone).toFormat(format);
}

/**
 * Returns true if the given formatted date string (e.g. "March 01, 2026")
 * is strictly before today in Asia/Manila timezone.
 */
export function isPastDate(dateStr: string, zone = "Asia/Manila"): boolean {
  if (!dateStr) return false;
  const dt = DateTime.fromFormat(dateStr, "LLLL dd, yyyy", { zone });
  if (!dt.isValid) return false;
  return dt.startOf("day") < DateTime.now().setZone(zone).startOf("day");
}

type DayLike = { date: unknown };

export const toMidnight = (v: unknown) => {
  const d = new Date(v as Date);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const isMonToFri = (d: Date) => {
  const day = d.getDay(); // Sun=0..Sat=6
  return day >= 1 && day <= 5;
};

export const mondayStartEpoch = (d: Date) => {
  const dd = new Date(d);
  const diffToMonday = (dd.getDay() + 6) % 7; // 0 if Monday
  dd.setDate(dd.getDate() - diffToMonday);
  dd.setHours(0, 0, 0, 0);
  return dd.getTime();
};

export const areConsecutiveMonFri = (dates: Date[]) => {
  const sorted = [...dates].sort((a, b) => a.getTime() - b.getTime());
  const dayMs = 24 * 60 * 60 * 1000;
  const spanDays = Math.round(
    (sorted[sorted.length - 1].getTime() - sorted[0].getTime()) / dayMs,
  );
  if (spanDays !== 4) return false;
  for (let i = 1; i < sorted.length; i++) {
    const diffDays = Math.round(
      (sorted[i].getTime() - sorted[i - 1].getTime()) / dayMs,
    );
    if (diffDays !== 1) return false;
  }
  return true;
};

export const WeekdaysMonToFriArray = <T extends DayLike>(item: z.ZodType<T>) =>
  z
    .array(item)
    .length(5, "Weekly menu must have 5 weekdays (Mon-Fri).")
    .superRefine((days, ctx) => {
      const dates = days.map((d) => toMidnight(d.date));
      if (dates.some((d) => isNaN(d.getTime()))) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["days"],
          message: "Invalid date found in days.",
        });
        return;
      }
      if (!dates.every(isMonToFri)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["days"],
          message: "Only Monday–Friday are allowed.",
        });
      }
      const mondaySet = new Set(dates.map(mondayStartEpoch));
      if (mondaySet.size !== 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["days"],
          message: "All days must belong to the same week (Mon–Fri).",
        });
      }
      if (!areConsecutiveMonFri(dates)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["days"],
          message: "Dates must be consecutive Monday–Friday.",
        });
      }
    });

export const validateWeekBoundaries = (
  weekStart: unknown,
  weekEnd: unknown,
  days: Array<DayLike>,
  ctx: z.RefinementCtx,
) => {
  if (!days || days.length === 0) return;
  const ws = toMidnight(weekStart);
  const we = toMidnight(weekEnd);
  if (isNaN(ws.getTime()) || isNaN(we.getTime())) return;

  if (ws.getDay() !== 1 || we.getDay() !== 5) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["weekStart"],
      message: "weekStart must be Monday and weekEnd must be Friday.",
    });
  }

  const dates = days
    .map((d) => toMidnight(d.date))
    .sort((a, b) => a.getTime() - b.getTime());

  if (
    ws.getTime() !== dates[0].getTime() ||
    we.getTime() !== dates[4].getTime()
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["weekStart"],
      message: "weekStart/weekEnd must match the first/last day.",
    });
  }
};

export const buildMonToFriDays = (monday: Date | string) => {
  const base = toMidnight(monday);
  const dayMs = 24 * 60 * 60 * 1000;
  return Array.from({ length: 5 }, (_, i) => ({
    date: new Date(base.getTime() + i * dayMs).toISOString(),
    slots: [] as Array<{ slot: string; mealId: string }>,
  }));
};

export const getCurrentTime = (): Date => {
  if (import.meta.env.DEV) {
    const params = new URLSearchParams(window.location.search);
    const forceNow = params.get("forceNow");
    if (forceNow) {
      const date = new Date(forceNow);
      if (!isNaN(date.getTime())) {
        console.log(`[DEV] Forcing current time to: ${date.toLocaleString()}`);
        return date;
      }
    }
  }
  return new Date();
};
