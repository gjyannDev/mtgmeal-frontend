import { FieldGroup, FieldSet } from "@/components/ui/field";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import { useFormContext } from "react-hook-form";
import type { ItemFormValues } from "../../inventory.schema";

export default function ItemStockIngredientStep() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ItemFormValues>();

  return (
    <FieldSet>
      <FieldGroup>
        <div className="flex flex-col gap">
          <h1 className="font-display">Stock Management</h1>
          <p className="font-body text-sm text-black-secondary">
            Enter details about the stock.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          {/* Initial Quantity */}
          <TextField
            name="currentStock"
            label="Initial Quantity *"
            type="number"
            placeholder="Enter initial quantity"
            register={register}
            registerOptions={{ valueAsNumber: true }}
            error={errors.currentStock?.message}
          />

          {/* Reorder Level */}
          <TextField
            name="reorderLevel"
            label="Reorder Level *"
            type="number"
            placeholder="Enter reorder level"
            register={register}
            registerOptions={{ valueAsNumber: true }}
            error={errors.reorderLevel?.message}
          />
        </div>
      </FieldGroup>
      <FieldGroup>
        <DateSelectField
          name="expirationDate"
          label="Expiration Date *"
          control={control}
          error={errors.expirationDate?.message}
        />
      </FieldGroup>
      <FieldGroup>
        {/* Item Notes */}
        <TextAreaField
          name="itemNotes"
          label="Notes"
          placeholder="Add item notes here...."
          description="Add details about the item."
          register={register}
          error={errors.itemNotes?.message}
        />
      </FieldGroup>
    </FieldSet>
  );
}
