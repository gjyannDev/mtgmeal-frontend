import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { MealWithPlanMacrosFormValues } from "@/modules/inventory/inventory.schema";
import type { OptionType } from "@/modules/inventory/types/inventory.types";
import type { MealPlanCategoryReturnedData } from "@/modules/meal-plans/meal-plans.schema";
import { SelectField } from "@/my-components/form/StatusSelectField";
import { TextField } from "@/my-components/form/TextField";
import { Trash2Icon } from "lucide-react";
import { useFormContext } from "react-hook-form";

export type MacrosRowParams = {
  index: number;
  onRemove: () => void;
  selectedPlan?: MealPlanCategoryReturnedData;
  selectedId: string;
  fieldId: string;
  availablePlanOptions: OptionType[]
};

export default function MacrosRow({
  index,
  onRemove,
  selectedPlan,
  selectedId,
  fieldId,
  availablePlanOptions
}: MacrosRowParams) {

  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<MealWithPlanMacrosFormValues>();

  return (
    <Card key={fieldId} className="shadow-sm border-0">
      <CardHeader className="flex flex-row items-end justify-between space-y-0 p-5">
        <div className="flex-1">
          <SelectField
            name={`mealPlanMacros.${index}.mealPlanCategoryId`}
            label="Meal Plan Category"
            control={control}
            placeholder="Select meal plan"
            options={[
              ...(selectedPlan
                ? [
                    {
                      label: selectedPlan.mealPlanName,
                      value: selectedPlan._id,
                    },
                  ]
                : []),
              ...availablePlanOptions,
            ]}
            error={errors.mealPlanMacros?.[index]?.mealPlanCategoryId?.message}
            fullWidth
            isClearable
          />
        </div>
        <Button
          data-testid="remove-macros-btn"
          variant="ghost"
          size="icon"
          type="button"
          onClick={onRemove}
          className="shrink-0"
        >
          <Trash2Icon className="h-4 w-4" />
        </Button>
      </CardHeader>

      {!!selectedId && (
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <TextField
              name={`mealPlanMacros.${index}.calories`}
              label="Calories (kcal)"
              type="number"
              placeholder="0"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              error={errors.mealPlanMacros?.[index]?.calories?.message}
            />
            <TextField
              name={`mealPlanMacros.${index}.protein`}
              label="Protein (g)"
              type="number"
              placeholder="0"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              error={errors.mealPlanMacros?.[index]?.protein?.message}
            />
            <TextField
              name={`mealPlanMacros.${index}.carbs`}
              label="Carbs (g)"
              type="number"
              placeholder="0"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              error={errors.mealPlanMacros?.[index]?.carbs?.message}
            />
            <TextField
              name={`mealPlanMacros.${index}.fats`}
              label="Fats (g)"
              type="number"
              placeholder="0"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              error={errors.mealPlanMacros?.[index]?.fats?.message}
            />
          </div>
        </CardContent>
      )}
    </Card>
  );
}
