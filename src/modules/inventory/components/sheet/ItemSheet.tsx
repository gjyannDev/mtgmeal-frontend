import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { ItemSchema, type ItemFormValues } from "../../inventory.schema";
import { useCreateItem } from "../../queries/inventory.queries";
import { type ItemSheetParams } from "../../types/inventory.types";
import ItemDetailsStep from "../steps/ItemDetailsStep";
import ItemStockIngredientStep from "../steps/ItemStockIngredientStep";

const steps = ["Item Details", "Stock Management"];

export default function ItemSheet({ onClose }: ItemSheetParams) {
  const [step, setStep] = useState(0);
  const isLastStep = step === steps.length - 1;

  const form = useForm<ItemFormValues>({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      sku: "",
      itemName: "",
      unit: undefined,
      itemCategory: "",
      itemNotes: "",
      currentStock: undefined,
      reorderLevel: undefined,
      unitCost: undefined,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    trigger,
  } = form;

  const { mutate: createItem, isPending: isCreatingItem } = useCreateItem();

  const handleOnSubmit = (data: ItemFormValues) => {
    createItem(data, {
      onSuccess: async () => {
        toast.success("Item Created", {
          description: `${data.itemName} has been successfully added to your inventory items.`,
        });
        onClose();
      },
      onError: () => {
        toast.error("Item Creation Failed", {
          description:
            "The item could not be created. Please try again or check the required fields.",
        });
      },
    });
  };

  const handleNext = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const isValid = await trigger([
      "sku",
      "itemName",
      "itemCategory",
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
              data-testid="create-item-btn"
              type="submit"
              size="sm"
              disabled={isSubmitting || isCreatingItem}
            >
              {isCreatingItem ? "Saving..." : "Create Item"}
            </Button>
          ) : (
            <Button
              data-testid="create-item-next-btn"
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
