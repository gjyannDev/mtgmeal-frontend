import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import {
  StockAdjustmentSchema,
  type StockAdjustmentFormValues,
} from "@/modules/inventory/inventory.schema";
import { useAdjustStock } from "@/modules/inventory/queries/inventory.queries";
import type { StockAdjustmentSheetParams } from "@/modules/inventory/types/inventory.types";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowDownCircle, ArrowUpCircle } from "lucide-react";
import { Controller, FormProvider, useForm } from "react-hook-form";

const STOCK_IN_REASONS = [
  "Purchase Order Received",
  "Return from Customer",
  "Inventory Correction",
  "Transfer In",
  "Other",
] as const;

const STOCK_OUT_REASONS = [
  "Damaged / Expired",
  "Waste / Spoilage",
  "Inventory Correction",
  "Transfer Out",
  "Personal Use",
  "Other",
] as const;

export default function StockAdjustmentSheet({
  item,
  onClose,
}: StockAdjustmentSheetParams) {
  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Stock",
    onClose,
  });

  const form = useForm<StockAdjustmentFormValues>({
    resolver: zodResolver(StockAdjustmentSchema),
    defaultValues: {
      itemId: item._id,
      type: "stock_in",
      quantity: undefined,
      reason: "",
      notes: "",
    },
  });

  const {
    handleSubmit,
    register,
    control,
    watch,
    formState: { errors },
    setValue,
  } = form;

  const adjustmentType = watch("type");
  const isStockIn = adjustmentType === "stock_in";
  const reasons = isStockIn ? STOCK_IN_REASONS : STOCK_OUT_REASONS;

  const { mutate: adjustStock, isPending } = useAdjustStock();

  const handleOnSubmit = (data: StockAdjustmentFormValues) => {
    adjustStock(
      data,
      buildCallbacks(
        isStockIn ? "stock in" : "stock out",
        `${item.itemName} (${data.quantity} ${item.unit})`,
      ),
    );
  };

  const handleTypeChange = (value: string) => {
    setValue("type", value as "stock_in" | "stock_out");
    setValue("reason", "");
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={handleSubmit(handleOnSubmit)}
        className="flex flex-col gap-24 font-body"
      >
        <FieldSet>
          {/* Adjustment Type Toggle */}
          <FieldGroup>
            <div className="flex flex-col gap-1">
              <h1 className="font-display">Adjustment Type</h1>
              <p className="font-body text-sm text-black-secondary">
                Select whether to add or remove stock.
              </p>
            </div>

            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <Tabs
                  value={field.value}
                  onValueChange={handleTypeChange}
                  className="w-full"
                >
                  <TabsList className="w-full justify-between border-none bg-accent-foreground shadow-xs p-0 rounded-none">
                    <TabsTrigger
                      value="stock_in"
                      className="p-0 border-b-2 border-transparent data-[state=active]:bg-primary data-[state=active]:text-background transition-colors rounded-none"
                    >
                      <ArrowUpCircle className="h-4 w-4" />
                      Stock In
                    </TabsTrigger>
                    <TabsTrigger
                      value="stock_out"
                      className="p-0 border-b-2 border-transparent data-[state=active]:bg-primary data-[state=active]:text-background transition-colors rounded-none"
                    >
                      <ArrowDownCircle className="h-4 w-4" />
                      Stock Out
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              )}
            />
          </FieldGroup>

          {/* Current Stock Info */}
          <FieldGroup>
            <div className="rounded-md border p-3 bg-muted/50">
              <div className="flex items-center justify-between text-sm">
                <span className="text-black-secondary font-body">
                  Current Stock
                </span>
                <span className="font-display font-bold">
                  {item.currentStock} {item.unit}
                </span>
              </div>
            </div>
          </FieldGroup>

          {/* Quantity */}
          <FieldGroup>
            <TextField
              name="quantity"
              label="Quantity"
              type="number"
              placeholder={`Enter quantity to ${isStockIn ? "add" : "remove"}`}
              register={register}
              registerOptions={{ valueAsNumber: true }}
              error={errors.quantity?.message}
              min={1}
            />
          </FieldGroup>

          {/* Reason */}
          <FieldGroup>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-display font-bold text-black-secondary">
                Reason
              </label>
              <Controller
                name="reason"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-2">
                    {reasons.map((reason) => (
                      <button
                        key={reason}
                        type="button"
                        onClick={() => field.onChange(reason)}
                        className={`rounded-full border px-3 py-1.5 text-sm transition-colors cursor-pointer ${
                          field.value === reason
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-input bg-background"
                        }`}
                      >
                        {reason}
                      </button>
                    ))}
                  </div>
                )}
              />
              {errors.reason && (
                <p className="text-sm text-destructive">
                  {errors.reason.message}
                </p>
              )}
            </div>
          </FieldGroup>

          {/* Notes */}
          <FieldGroup>
            <TextAreaField
              name="notes"
              label="Notes (optional)"
              placeholder="Add additional notes about this adjustment..."
              register={register}
              error={errors.notes?.message}
            />
          </FieldGroup>
        </FieldSet>

        {/* Actions */}
        <div className="flex justify-end items-center gap-2 font-body">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" disabled={isPending}>
            {isPending
              ? "Processing..."
              : isStockIn
                ? "Add Stock"
                : "Remove Stock"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
