import { Button } from "@/components/ui/button";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { formatDate } from "@/utils/date.utils";
import {
  ItemSchema,
  type ItemFormValues,
} from "@/modules/inventory/inventory.schema";
import {
  useCreateItem,
  useUpdateItem,
} from "@/modules/inventory/queries/inventory.queries";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { type ItemSheetParams } from "../../types/inventory.types";
import ItemDetailsStep from "../steps/ItemDetailsStep";
import ItemStockIngredientStep from "../steps/ItemStockIngredientStep";

const steps = ["Item Details", "Stock Management"];

export default function ItemSheet({
  mode,
  initialData,
  onClose,
}: ItemSheetParams) {
  const [step, setStep] = useState(0);
  const isLastStep = step === steps.length - 1;
  const isEditMode = mode === "edit";

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Item",
    onClose,
  });

  const form = useForm<ItemFormValues>({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      sku: initialData?.sku ?? "",
      itemName: initialData?.itemName ?? "",
      unit: initialData?.unit ?? undefined,
      itemUnit: initialData?.itemUnit ?? undefined,
      itemCategory: initialData?.itemCategory ?? undefined,
      itemNotes: initialData?.itemNotes ?? "",
      currentStock: initialData?.currentStock ?? undefined,
      reorderLevel: initialData?.reorderLevel ?? undefined,
      expirationDate: initialData?.expirationDate
        ? formatDate(initialData.expirationDate)
        : null,
      unitCost: initialData?.unitCost ?? undefined,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    trigger,
  } = form;

  const { mutate: createItem, isPending: isCreatingItem } = useCreateItem();
  const { mutate: updateItem, isPending: isUpdatingItem } = useUpdateItem();

  const handleOnSubmit = (data: ItemFormValues) => {
    if (isEditMode) {
      if (!initialData?._id) {
        toast.error("Missing item ID");
        return;
      }

      updateItem(
        {
          id: initialData._id,
          values: data,
        },
        buildCallbacks("update", data.itemName),
      );

      return;
    }

    createItem(data, buildCallbacks("create", data.itemName));
  };

  const handleNext = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const isValid = await trigger([
      "sku",
      "itemName",
      "itemCategory",
      "itemUnit",
      "unit",
      "unitCost",
    ]);

    if (!isValid) return;

    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={handleSubmit(handleOnSubmit)}
        className="flex flex-col gap-24 font-body"
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Step {step + 1} of {steps.length}
            </span>
            <span className="font-medium">{steps[step]}</span>
          </div>

          <div className={step === 0 ? "block" : "hidden"}>
            <ItemDetailsStep />
          </div>
          <div className={step === 1 ? "block" : "hidden"}>
            <ItemStockIngredientStep />
          </div>
        </div>

        <div className="flex justify-end items-center gap-2 font-body">
          {step === 0 ? (
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleBack}
              disabled={step === 0}
            >
              Back
            </Button>
          )}

          {isLastStep ? (
            <Button
              data-testid="submit-item-btn"
              type="submit"
              size="sm"
              disabled={isSubmitting || isCreatingItem || isUpdatingItem}
            >
              {isEditMode
                ? isUpdatingItem
                  ? "Saving..."
                  : "Save Changes"
                : isCreatingItem
                  ? "Saving..."
                  : "Create Item"}
            </Button>
          ) : (
            <Button
              data-testid="submit-item-next-btn"
              type="button"
              size="sm"
              onClick={(e) => handleNext(e)}
              disabled={isSubmitting}
            >
              Next
            </Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}
