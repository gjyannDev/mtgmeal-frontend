import type { WeeklyMenuFormValues } from "@/modules/meal-plans/meal-plans.schema";
import type { EditAddWeeklyMenuProps } from "@/modules/meal-plans/types/meal.plan.types";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/my-components/form/SelectField";
import { useGetMealOptions } from "@/modules/inventory/queries/inventory.queries";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { toast } from "sonner";
import type React from "react";

const TOAST_OPTS = {
  position: "bottom-left" as const,
  duration: 3000,
  visibleToasts: 3,
};

export default function AddWeeklyMenuSheet({
  dayIndex,
  onClose,
}: EditAddWeeklyMenuProps) {
  const slotOptions = [
    { value: "breakfast", label: "Breakfast" },
    { value: "snack", label: "Snack" },
    { value: "meal1", label: "Meal One" },
    { value: "meal2", label: "Meal Two" },
    { value: "meal3", label: "Meal Three" },
  ];

  const {
    control,
    formState: { errors },
    resetField,
    trigger,
  } = useFormContext<WeeklyMenuFormValues>();

  const {
    fields: slotField,
    append: appendSlot,
    remove: removeSlot,
  } = useFieldArray({
    control,
    name: `days.${dayIndex}.slots`,
  });

  const { data: mealOptions } = useGetMealOptions();

  const handleAddSlots = () => {
    if (slotField.length > 4) {
      toast.error("Slot capacity maxed", TOAST_OPTS);
      return;
    }

    appendSlot({ slot: "breakfast", mealId: "" });
  };

  const handleCancel = () => {
    slotField.forEach((_, index) => {
      resetField(`days.${dayIndex}.slots.${index}.slot`);
      resetField(`days.${dayIndex}.slots.${index}.mealId`);
    });
    removeSlot();

    onClose();
  };

  const handleDone = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const slotFieldNames = slotField.flatMap((_, index) => [
      `days.${dayIndex}.slots.${index}.slot`,
      `days.${dayIndex}.slots.${index}.mealId`,
    ]) as Array<
      | `days.${number}.slots.${number}.slot`
      | `days.${number}.slots.${number}.mealId`
    >;

    const isValid = await trigger(slotFieldNames);

    if (!isValid) {
      toast.error("Please fill all slot and meal fields", TOAST_OPTS);
      return;
    }

    onClose();
  };

  return (
    <FieldSet className="flex flex-col gap-16">
      <FieldGroup>
        <div className="flex flex-row justify-between mt-16">
          <div>
            <h2 className="font-display text-md">Choose Meals</h2>
            <p className="text-xs">Choose meal for each slot for this week.</p>
          </div>
          <Button type="button" size="sm" onClick={handleAddSlots}>
            <PlusIcon />
          </Button>
        </div>
        {slotField.length === 0 && (
          <p className="text-xs text-black-secondary">
            No slots yet. Add one below.
          </p>
        )}

        {slotField.map((slot, index) => (
          <div key={slot.id} className="flex flex-row gap-12 items-end">
            <SelectField
              name={`days.${dayIndex}.slots.${index}.slot`}
              label="Slot"
              control={control}
              placeholder="Select slot"
              options={slotOptions}
              width="w-full"
              error={errors.days?.[dayIndex]?.slots?.[index]?.slot?.message}
            />

            <SelectField
              name={`days.${dayIndex}.slots.${index}.mealId`}
              label="Meal"
              control={control}
              placeholder="Select meal"
              options={mealOptions ?? []}
              width="w-full"
              error={errors.mealPlanId?.message}
              isClearable
            />

            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => removeSlot(index)}
            >
              <Trash2Icon />
            </Button>
          </div>
        ))}
      </FieldGroup>
      <FieldGroup className="flex flex-row gap-12">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={slotField.length === 0}
          onClick={handleDone}
        >
          Done
        </Button>
      </FieldGroup>
    </FieldSet>
  );
}
