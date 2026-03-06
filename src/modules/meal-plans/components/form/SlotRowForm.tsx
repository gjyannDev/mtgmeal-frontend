import { Button } from "@/components/ui/button";
import { useGetMealOptions } from "@/modules/inventory/queries/inventory.queries";
import type { WeeklyMenuFormValues } from "@/modules/meal-plans/meal-plans.schema";
import { SelectField } from "@/my-components/form/SelectField";
import { Trash2Icon } from "lucide-react";
import { useWatch, type Control, type FieldErrors } from "react-hook-form";

const SLOT_OPTIONS = [
  { value: "breakfast", label: "Breakfast" },
  { value: "snack", label: "Snack" },
  { value: "meal1", label: "Meal One" },
  { value: "meal2", label: "Meal Two" },
  { value: "meal3", label: "Meal Three" },
];

interface SlotRowProps {
  dayIndex: number;
  slotIndex: number;
  control: Control<WeeklyMenuFormValues>;
  errors: FieldErrors<WeeklyMenuFormValues>;
  onRemove: () => void;
}

export function SlotRow({
  dayIndex,
  slotIndex,
  control,
  errors,
  onRemove,
}: SlotRowProps) {
  const selectedSlot = useWatch({
    control,
    name: `days.${dayIndex}.slots.${slotIndex}.slot`,
  });

  const { data: mealOptions } = useGetMealOptions(selectedSlot);

  return (
    <div className="flex flex-wrap gap-3 items-end sm:gap-12">
      <SelectField
        name={`days.${dayIndex}.slots.${slotIndex}.slot`}
        label="Slot"
        control={control}
        placeholder="Select slot"
        options={SLOT_OPTIONS}
        width="w-[116px]"
        error={errors.days?.[dayIndex]?.slots?.[slotIndex]?.slot?.message}
      />

      <div className="flex flex-1 items-end gap-2 min-w-0">
        <div className="flex-1 min-w-0">
          <SelectField
            name={`days.${dayIndex}.slots.${slotIndex}.mealId`}
            label="Meal"
            control={control}
            placeholder="Select meal"
            options={mealOptions ?? []}
            fullWidth
            error={errors.days?.[dayIndex]?.slots?.[slotIndex]?.mealId?.message}
            isClearable
            showTooltip
          />
        </div>

        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="shrink-0 self-end"
          onClick={onRemove}
        >
          <Trash2Icon />
        </Button>
      </div>
    </div>
  );
}
