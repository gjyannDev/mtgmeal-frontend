import { FieldGroup, FieldSet } from "@/components/ui/field";
import { SelectField } from "@/my-components/form/SelectField";
import { TextField } from "@/my-components/form/TextField";
import {
  mapItemCategoryToOptions,
  mapItemPackagingToOptions,
  mapUnitToOptions,
} from "@/utils/select-options.utils";
import { useFormContext } from "react-hook-form";
import type { ItemFormValues } from "../../inventory.schema";

export default function ItemDetailsStep() {
  const {
    register,
    formState: { errors },
    control,
  } = useFormContext<ItemFormValues>();

  const unitOptions = mapUnitToOptions("Kilogram");
  const categoryOptions = mapItemCategoryToOptions();
  const packagingOptions = mapItemPackagingToOptions();

  return (
    <FieldSet>
      <FieldGroup className="flex flex-row gap-2">
        {/* Item Name */}
        <TextField
          name="itemName"
          label="Item Name *"
          placeholder="Enter item name"
          register={register}
          error={errors.itemName?.message}
        />

        {/* Category */}
        <SelectField
          name="itemCategory"
          label="Category *"
          control={control}
          placeholder="Select category"
          options={categoryOptions}
          error={errors.itemCategory?.message}
          isClearable
          fullWidth
        />
      </FieldGroup>

      <FieldGroup className="flex flex-row gap-2">
        <SelectField
          name="unit"
          label="Unit of Measurement *"
          control={control}
          placeholder="Select unit"
          options={unitOptions}
          error={errors.unit?.message}
          width="w-[172px]"
        />

        <SelectField
          name="itemUnit"
          label="Packaging Type *"
          control={control}
          placeholder="Select packaging"
          options={packagingOptions}
          error={errors.itemUnit?.message}
          isClearable
          width="w-[172px]"
        />
      </FieldGroup>

      <FieldGroup className="flex flex-col gap-0">
        <TextField
          name="sku"
          label="Stock Keeping Unit"
          placeholder="Enter SKU"
          register={register}
          error={errors.sku?.message}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Leave blank to auto-generate.
        </p>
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
          label="Unit Cost *"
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
