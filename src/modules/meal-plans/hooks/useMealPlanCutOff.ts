import { getCurrentTime } from "@/utils/date.utils";
import { useMemo } from "react";

export type UserMealPlanCutOffProps = {
  cutoffTime: string;
  selectedStartDate: string;
};

export function useMealPlanCutOff({
  cutoffTime,
  selectedStartDate,
}: UserMealPlanCutOffProps) {
  const isTodayMondayPastCutoff = useMemo(() => {
    const now = getCurrentTime();

    if (now.getDay() !== 1) return false;

    const [cutoffHour, cutoffMinute] = cutoffTime.split(":").map(Number);
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const cutoffMinutes = cutoffHour * 60 + cutoffMinute;

    return currentMinutes >= cutoffMinutes;
  }, [cutoffTime]);

  const isStartDateTodayMonday = useMemo(() => {
    if (!selectedStartDate) return false;

    const now = getCurrentTime();

    if (now.getDay() !== 1) return false;

    const startDate = new Date(selectedStartDate);

    return (
      startDate.getFullYear() === now.getFullYear() &&
      startDate.getMonth() === now.getMonth() &&
      startDate.getDate() === now.getDate()
    );
  }, [selectedStartDate]);

  const isPMDeliveryDisabled = useMemo(() => {
    if (!selectedStartDate) return false;
    const now = getCurrentTime();
    const [cutoffHour, cutoffMinute] = cutoffTime.split(":").map(Number);
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const cutoffMinutes = cutoffHour * 60 + cutoffMinute;
    const isPastCutoff = currentMinutes >= cutoffMinutes;
    const startDate = new Date(selectedStartDate);
    const todayDay = now.getDay();

    if (todayDay === 1 && isPastCutoff && isStartDateTodayMonday) return true;

    if (todayDay === 0 && isPastCutoff) {
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const isTomorrowMonday = tomorrow.getDay() === 1;
      const isSelectingTomorrowMonday =
        startDate.getFullYear() === tomorrow.getFullYear() &&
        startDate.getMonth() === tomorrow.getMonth() &&
        startDate.getDate() === tomorrow.getDate();
      if (isTomorrowMonday && isSelectingTomorrowMonday) return true;
    }

    return false;
  }, [selectedStartDate, cutoffTime, isStartDateTodayMonday]);

  return { isTodayMondayPastCutoff, isPMDeliveryDisabled };
}
