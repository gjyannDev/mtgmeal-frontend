import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { TextField } from "@/my-components/form/TextField";
import { PlusIcon, Trash2Icon } from "lucide-react";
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

  const dayBundles = watch("dayBundles") ?? [];

  const handleAppendOption = () => {
    appendOption({
      label: `Option ${optionFields.length + 1}`,
      calories: 0,
      mealsPerDay: 1,
      pricesPerBundle: dayBundles.map((bundle) => ({
        days: bundle.days,
        price: 0,
      })),
    });
  };

  return (
    <FieldSet>
      <FieldGroup className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-display">Day Bundles</h2>
            <p className="text-xs text-muted-foreground">
              Add day bundles for this meal plan.
            </p>
          </div>
          <Button
            type="button"
            data-testid="add-day-bundle-btn"
            size="sm"
            onClick={() => appendDayBundle({ days: 1 })}
          >
            <PlusIcon />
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
                variant="ghost"
                data-testid="remove-day-bundle-btn"
                size="icon"
                type="button"
                onClick={() => removeDayBundle(index)}
              >
                <Trash2Icon />
              </Button>
            </div>
          ))}
          {errors.dayBundles?.message && (
            <p className="text-sm text-destructive">
              {errors.dayBundles.message}
            </p>
          )}
        </div>
      </FieldGroup>
      <FieldGroup className="">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-display">Calorie & Prices</h2>
            <p className="text-xs text-muted-foreground">
              Add calories & prices for this meal plan.
            </p>
          </div>
          <Button
            type="button" 
            size="sm"
            data-testid="add-option-btn"
            onClick={handleAppendOption}>
            <PlusIcon />
          </Button>
        </div>

        {optionFields.map((option, optionIndex) => (
          <Card key={option.id}>
            <CardHeader className="flex items-center justify-between">
              <h3 className="font-semibold">Option {optionIndex + 1}</h3>
              <Button
                type="button"
                data-testid="remove-option-btn"
                variant="ghost"
                size="sm"
                onClick={() => removeOption(optionIndex)}
              >
                <Trash2Icon />
              </Button>
            </CardHeader>

            {/* Calories and Meals per day */}
            <CardContent className="flex flex-col gap-16">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <TextField<MealPlanCategoryFormValues>
                    name={`options.${optionIndex}.calories` as const}
                    label="Calories"
                    type="number"
                    placeholder="Enter calories"
                    register={register}
                    registerOptions={{ valueAsNumber: true }}
                    error={
                      errors?.options?.[optionIndex]?.calories?.message as
                        | string
                        | undefined
                    }
                  />
                </div>

                <div>
                  <TextField
                    name={`options.${optionIndex}.mealsPerDay` as const}
                    label="Meals Per Day"
                    type="number"
                    placeholder="Enter meals per day"
                    register={register}
                    registerOptions={{ valueAsNumber: true }}
                    error={
                      errors.options?.[optionIndex]?.mealsPerDay?.message as
                        | string
                        | undefined
                    }
                  />
                </div>
              </div>

              {/* Prices per bundle */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Total price per bundle
                </Label>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {dayBundles.map((bundle, dayIndex) => (
                    <div key={`${option.id}-${dayIndex}`}>
                      <TextField
                        name={
                          `options.${optionIndex}.pricesPerBundle.${dayIndex}.price` as const
                        }
                        type="number"
                        label={`${bundle?.days ?? "N"} days`}
                        placeholder="Enter price"
                        register={register}
                        registerOptions={{ valueAsNumber: true }}
                        error={
                          errors?.options?.[optionIndex]?.pricesPerBundle?.[
                            dayIndex
                          ]?.price?.message
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {errors.options?.message && (
          <p className="text-sm text-destructive">{errors.options.message}</p>
        )}
      </FieldGroup>
    </FieldSet>
  );
}
