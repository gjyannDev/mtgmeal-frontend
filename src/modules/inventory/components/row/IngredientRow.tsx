import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { MealWithPlanMacrosFormValues } from "@/modules/inventory/inventory.schema";
import { useGetItemById } from "@/modules/inventory/queries/inventory.queries";
import type { IngredientRowParams } from "@/modules/inventory/types/inventory.types";
import { ensureUnit } from "@/modules/inventory/utils/inventory.utils";
import { SelectField } from "@/my-components/form/SelectField";
import { TextField } from "@/my-components/form/TextField";
import { Trash2Icon } from "lucide-react";
import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

export default function IngredientRow({
  index,
  fieldId,
  itemOptions,
  onRemove,
}: IngredientRowParams) {
  const {
    control,
    register,
    setValue,
    formState: { errors },
  } = useFormContext<MealWithPlanMacrosFormValues>();

  const selectedId = useWatch({
    control,
    name: `ingredientEntry.${index}.ingredientId`,
  }) as string | undefined;

  // Watch current quantity to avoid overriding existing meal values
  const currentQuantity = useWatch({
    control,
    name: `ingredientEntry.${index}.quantity`,
  }) as number | undefined;

  const { data: itemById } = useGetItemById(selectedId || "");

  useEffect(() => {
    if (!itemById) return;
    // Always sync unit to the selected item's unit
    setValue(`ingredientEntry.${index}.unit`, ensureUnit(itemById.unit));
    // Only auto-fill quantity when it's at default (0)
    if (currentQuantity === 0) {
      setValue(`ingredientEntry.${index}.quantity`, itemById.currentStock);
    }
  }, [itemById, index, setValue, currentQuantity]);

  return (
    <Card key={fieldId} className="shadow-sm border-0">
      <CardHeader className="flex flex-row items-end justify-between space-y-0 p-5">
        <div className="flex-1">
          <SelectField
            name={`ingredientEntry.${index}.ingredientId`}
            label="Ingredient"
            control={control}
            placeholder="Select ingredient"
            options={itemOptions}
            error={errors.ingredientEntry?.[index]?.ingredientId?.message}
            fullWidth
            isClearable
          />
        </div>
        <Button
          data-testid="remove-ing-btn"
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
              name={`ingredientEntry.${index}.quantity`}
              label="Quantity"
              type="number"
              placeholder="0"
              register={register}
              registerOptions={{ valueAsNumber: true }}
              error={errors.ingredientEntry?.[index]?.quantity?.message}
            />
            <TextField
              name={`ingredientEntry.${index}.unit`}
              label="Unit"
              placeholder="e.g. g, kg, ml"
              register={register}
              error={errors.ingredientEntry?.[index]?.unit?.message}
              disabled
            />
          </div>
        </CardContent>
      )}
    </Card>
  );
}
