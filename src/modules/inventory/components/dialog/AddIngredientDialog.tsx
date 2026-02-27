import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import IngredientRow from "@/modules/inventory/components/row/IngredientRow";
import {
  AddIngredientDialogSchema,
  type IngredientValueType,
  type MealWithPlanMacrosFormValues,
} from "@/modules/inventory/inventory.schema";
import type { AddIngredientDialogProps } from "@/modules/inventory/types/inventory.types";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FormProvider,
  useFieldArray,
  useForm,
  type UseFormReturn,
} from "react-hook-form";
import { useEffect } from "react";

export function AddIngredientDialog({
  open,
  onClose,
  onAdd,
  itemOptions,
  initialData,
}: AddIngredientDialogProps) {
  const isEditMode = !!initialData;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const form = useForm<any>({
    resolver: zodResolver(AddIngredientDialogSchema),
    defaultValues: {
      mealName: "",
      mealCategoryId: "",
      mealPlanMacros: [],
      ingredientEntry: [{ ingredientId: "", quantity: 0, unit: "g" }],
    },
  });

  const { control, reset, trigger, getValues } = form;

  useEffect(() => {
    if (open) {
      reset({
        mealName: "",
        mealCategoryId: "",
        mealPlanMacros: [],
        ingredientEntry: [
          initialData ?? { ingredientId: "", quantity: 0, unit: "g" },
        ],
      });
    }
  }, [open, initialData, reset]);

  const { fields } = useFieldArray({ name: "ingredientEntry", control });

  const handleAdd = async () => {
    const isValid = await trigger("ingredientEntry");
    if (!isValid) return;
    const ingredient = getValues("ingredientEntry.0") as IngredientValueType;
    if (!ingredient) return;
    onAdd(ingredient);
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display">
            {isEditMode ? "Edit Ingredient" : "Add Ingredient"}
          </DialogTitle>
        </DialogHeader>
        <FormProvider
          {...(form as unknown as UseFormReturn<MealWithPlanMacrosFormValues>)}
        >
          <form className="flex flex-col gap-4 mt-12">
            {fields.map((field) => (
              <IngredientRow
                key={field.id}
                fieldId={field.id}
                index={0}
                itemOptions={itemOptions}
                onRemove={() => {}}
                hideRemove
              />
            ))}
            <DialogFooter className="mt-12">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleClose}
              >
                Cancel
              </Button>
              <Button type="button" size="sm" onClick={handleAdd}>
                {isEditMode ? "Save" : "Add"}
              </Button>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
