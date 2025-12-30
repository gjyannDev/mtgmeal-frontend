import { Button } from "@/components/ui/button";
import type { WeeklyMenuFormValues } from "@/modules/meal-plans/meal-plans.schema";
import { format } from "date-fns";
import { useFieldArray, useFormContext } from "react-hook-form";

export default function WeeklyMenuDayCard({
  date,
  dayIndex,
}: {
  date: string;
  dayIndex: number;
}) {
  const { control } = useFormContext<WeeklyMenuFormValues>();

  const { fields: slots } = useFieldArray({
    control,
    name: `days.${dayIndex}.slots`,
  });

  return (
    <div className="rounded-md border p-16 flex flex-col gap-8">
      <div>
        <h4 className="font-display">{format(new Date(date), "EEEE")}</h4>
        <p className="text-xs text-black-secondary">
          {format(new Date(date), "MMM dd")}
        </p>
      </div>

      {slots.length === 0 ? (
        <p className="text-xs text-black-secondary">No meals selected</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {slots.map((slot) => (
            <li key={slot.id} className="text-sm">
              {slot.slot}
            </li>
          ))}
        </ul>
      )}

      <Button type="button">Edit meals</Button>
    </div>
  );
}
