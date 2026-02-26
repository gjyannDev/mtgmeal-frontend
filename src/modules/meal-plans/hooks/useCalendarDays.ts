import { getCurrentTime } from "@/utils/date.utils";
import { useMemo } from "react";

interface UseCalendarDaysProps {
  fullWeekDates: Set<string>;
  isTodayMondayPastCutoff: boolean;
}

export function useCalendarDays({
  fullWeekDates,
  isTodayMondayPastCutoff,
}: UseCalendarDaysProps) {
  const nextMondays = useMemo(() => {
    const mondays: string[] = [];
    const today = getCurrentTime();
    const current = new Date(today);

    while (current.getDay() !== 1) {
      current.setDate(current.getDate() + 1);
    }

    if (
      isTodayMondayPastCutoff &&
      current.getFullYear() === today.getFullYear() &&
      current.getMonth() === today.getMonth() &&
      current.getDate() === today.getDate()
    ) {
      current.setDate(current.getDate() + 7);
    }

    while (mondays.length < 3) {
      const year = current.getFullYear();
      const month = String(current.getMonth() + 1).padStart(2, "0");
      const day = String(current.getDate()).padStart(2, "0");
      const iso = `${year}-${month}-${day}`;

      if (!fullWeekDates.has(iso)) {
        mondays.push(
          current.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
        );
      }

      current.setDate(current.getDate() + 7);
    }

    return mondays;
  }, [fullWeekDates, isTodayMondayPastCutoff]);

  const disabledDays = useMemo(() => {
    const matchers: import("react-day-picker").Matcher[] = [
      (date: Date) => date.getDay() !== 1,
      { before: getCurrentTime() },
    ];

    if (isTodayMondayPastCutoff) {
      const today = getCurrentTime();
      matchers.push((date: Date) => {
        return (
          date.getFullYear() === today.getFullYear() &&
          date.getMonth() === today.getMonth() &&
          date.getDate() === today.getDate()
        );
      });
    }

    if (fullWeekDates.size > 0) {
      matchers.push((date: Date) => {
        if (date.getDay() !== 1) return false;

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const iso = `${year}-${month}-${day}`;

        return fullWeekDates.has(iso);
      });
    }

    return matchers;
  }, [fullWeekDates, isTodayMondayPastCutoff]);

  return { nextMondays, disabledDays };
}
