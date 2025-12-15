import { FieldGroup, FieldSet } from "@/components/ui/field";
import { SelectField } from "@/my-components/form/StatusSelectField";
import { TextField } from "@/my-components/form/TextField";
import { mapUnitToOptions } from "@/utils/select-options.utils";
import { useFormContext } from "react-hook-form";
import type { ItemFormValues } from "../../inventory.schema";

export default function ItemDetailsStep() {
  const {
    register,
    formState: { errors },
    control,
  } = useFormContext<ItemFormValues>();

  const unitOptions = mapUnitToOptions("Kilogram");

  return (
    <FieldSet>
      <FieldGroup className="flex flex-row gap-2">
        {/* Item Name */}
        <TextField
          name="itemName"
          label="Item Name"
          placeholder="Enter item name"
          register={register}
          error={errors.itemName?.message}
        />

        {/* Category */}
        <TextField
          name="itemCategory"
          label="Category"
          placeholder="Enter category"
          register={register}
          error={errors.itemCategory?.message}
        />
      </FieldGroup>

      <FieldGroup className="flex flex-row gap-2">
        <SelectField
          name="unit"
          label="Unit of Measurement"
          control={control}
          placeholder="Select unit"
          options={unitOptions}
          error={errors.unit?.message}
          width="w-[172px]"
        />

        <TextField
          name="sku"
          label="SKU (Stock Keeping Unit)"
          placeholder="Enter SKU"
          register={register}
          error={errors.sku?.message}
        />
      </FieldGroup>

      <FieldGroup className="flex flex-col gap-3">
        <div className="flex flex-col gap">
          <h1 className="font-display">Cost Details</h1>
          <p className="font-body text-sm text-black-secondary">
            Enter cost of ingredient or raw material.
          </p>
        </div>
        <TextField
          name="unitCost"
          label="Purchase Cost"
          type="number"
          placeholder="Enter cost"
          register={register}
          registerOptions={{ valueAsNumber: true }}
          error={errors.unitCost?.message}
        />
      </FieldGroup>
    </FieldSet>
  );
}
