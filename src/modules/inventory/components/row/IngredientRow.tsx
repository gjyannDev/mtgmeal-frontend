import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { MealWithPlanMacrosFormValues } from "@/modules/inventory/inventory.schema";
import { useGetItemById } from "@/modules/inventory/queries/inventory.queries";
import type { IngredientRowParams } from "@/modules/inventory/types/inventory.types";
import {
  ensureUnit,
  getStepMinForUnit,
  parseNumeric,
} from "@/modules/inventory/utils/inventory.utils";
import { ComboboxField } from "@/my-components/form/ComboboxField";
import { TextField } from "@/my-components/form/TextField";
import { Trash2Icon } from "lucide-react";
import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

export default function IngredientRow({
  index,
  fieldId,
  itemOptions,
  onRemove,
  hideRemove = false,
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

  const unit = useWatch({
    control,
    name: `ingredientEntry.${index}.unit`,
  }) as string | undefined;

  const { step, min } = getStepMinForUnit(unit);
  const { data: itemById } = useGetItemById(selectedId || "");

  useEffect(() => {
    if (!itemById) return;
    // Always sync unit to the selected item's unit
    setValue(`ingredientEntry.${index}.unit`, ensureUnit(itemById.unit));
  }, [itemById, index, setValue, currentQuantity]);

  return (
    <Card key={fieldId} className="shadow-sm border-0">
      <CardHeader className="flex flex-row items-end justify-between space-y-0 p-5">
        <div className="flex-1">
          <ComboboxField
            name={`ingredientEntry.${index}.ingredientId`}
            label="Ingredient"
            control={control}
            placeholder="Select ingredient"
            searchPlaceholder="Search ingredients..."
            options={itemOptions}
            error={errors.ingredientEntry?.[index]?.ingredientId?.message}
            fullWidth
            isClearable
            className="w-full"
            disablePortal
          />
        </div>
        {!hideRemove && (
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
        )}
      </CardHeader>

      {!!selectedId && (
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <TextField
              name={`ingredientEntry.${index}.quantity`}
              label="Quantity"
              type="number"
              step={step}
              min={min}
              inputMode={step === 1 ? "numeric" : "decimal"}
              placeholder="0"
              register={register}
              registerOptions={{
                valueAsNumber: true,
                validate: {
                  requiredNumber: (v: unknown) => {
                    const n = parseNumeric(v);
                    return Number.isFinite(n) || "Quantity is required";
                  },
                  minCheck: (v: unknown) => {
                    const n = parseNumeric(v);
                    return (
                      n >= min || `Minimum is ${min} for unit ${unit ?? ""}`
                    );
                  },
                  wholeForPc: (v: unknown) => {
                    const n = parseNumeric(v);
                    return (
                      unit !== "pc" ||
                      Number.isInteger(n) ||
                      "Pieces must be a whole number"
                    );
                  },
                },
              }}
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
