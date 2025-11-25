import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { TextField } from "@/my-components/form/TextField";
import { Trash2Icon } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import type { MealPlanCategoryFormValues } from "../../meal-plans.schema";

export default function CategoryOptionsStep() {
  const {
    control,
    formState: { errors },
    register,
    watch,
  } = useFormContext<MealPlanCategoryFormValues>();

  const {
    fields: dayBundleFields,
    append: appendDayBundle,
    remove: removeDayBundle,
  } = useFieldArray({
    control,
    name: "dayBundles",
  });

  const {
    fields: optionFields,
    append: appendOption,
    remove: removeOption,
  } = useFieldArray({
    control,
    name: "options",
  });

  const dayBundles = watch("dayBundles");

  return (
    <FieldSet>
      <FieldGroup className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">Day Bundles</h2>
            <p className="text-xs text-muted-foreground">
              Add day bundles for this meal plan.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => appendDayBundle({ days: 1 })}
          >
            + Add day
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {dayBundleFields.map((field, index) => (
            <div key={field.id} className="flex items-center gap-2">
              <TextField
                name={`dayBundles.${index}.days` as const}
                placeholder="Days"
                register={register}
                registerOptions={{ valueAsNumber: true }}
                error={errors.dayBundles?.[index]?.days?.message}
              />
              <Button
                variant="outline"
                size="icon"
                type="button"
                onClick={() => removeDayBundle(index)}
              >
                <Trash2Icon />
              </Button>
            </div>
          ))}
        </div>
      </FieldGroup>
      <FieldGroup className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">Calorie & Prices</h2>
            <p className="text-xs text-muted-foreground">
              Add day bundles for this meal plan.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => appendDayBundle({ days: 1 })}
          >
            + Add Option
          </Button>
        </div>
      </FieldGroup>
    </FieldSet>
  );
}
