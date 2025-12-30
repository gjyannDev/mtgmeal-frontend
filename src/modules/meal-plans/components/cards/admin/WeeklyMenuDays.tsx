import WeeklyMenuDayCard from "@/modules/meal-plans/components/cards/admin/WeeklyMenuDayCard";
import type { WeeklyMenuFormValues } from "@/modules/meal-plans/meal-plans.schema";
import { useFieldArray, useFormContext } from "react-hook-form";

export default function WeeklyMenuDays() {
  const { control } = useFormContext<WeeklyMenuFormValues>();

  const { fields } = useFieldArray({
    control,
    name: "days",
  });

  return (
    <div className="grid grid-cols-5 gap-16">
      {fields.map((day, index) => (
        <WeeklyMenuDayCard key={day.id} date={day.date} dayIndex={index} />
      ))}
    </div>
  );
}
