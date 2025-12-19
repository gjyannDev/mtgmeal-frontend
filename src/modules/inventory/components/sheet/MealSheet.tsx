import { FieldGroup, FieldSet } from "@/components/ui/field";
import {
  MealSchema,
  type MealFormValues,
} from "@/modules/inventory/inventory.schema";
import { useGetAllMealCategoryOptions } from "@/modules/inventory/queries/inventory.queries";
import type { MealSheetParams } from "@/modules/inventory/types/inventory.types";
import { SelectField } from "@/my-components/form/StatusSelectField";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function MealSheet({
  mode,
  initialData,
  onClose,
}: MealSheetParams) {
  const defaultMealCategoryId =
    typeof initialData?.mealCategoryId === "string"
      ? initialData.mealCategoryId
      : initialData?.mealCategoryId?._id ?? "";

  const form = useForm<MealFormValues>({
    resolver: zodResolver(MealSchema),
    defaultValues: {
      mealCategoryId: defaultMealCategoryId,
      mealName: "",
      ingredientEntry: [
        { ingredientId: "", ingredientName: "", quantity: 0, unit: undefined },
      ],
    },
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
  } = form;

  const { data: mealCategoryOptions } = useGetAllMealCategoryOptions();

  const handleOnSubmit = (data: MealFormValues) => {
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(handleOnSubmit)}
      className="flex flex-col gap-24 font-body"
    >
      <FieldSet>
        <FieldGroup className="flex gap">
          <div className="flex flex-col gap">
            <h1 className="font-display">Cost Details</h1>
            <p className="font-body text-sm text-black-secondary">
              Enter cost of ingredient or raw material.
            </p>
          </div>
          <div className="flex flex-row gap-2">
            <TextField
              name="mealName"
              label="Meal Name"
              placeholder="Enter meal name"
              register={register}
              error={errors.mealName?.message}
            />
            <SelectField
              name="mealCategoryId"
              label="Unit of Measurement"
              control={control}
              placeholder="Select category"
              options={mealCategoryOptions ?? []}
              error={errors.mealCategoryId?.message}
              fullWidth
              isClearable
            />
          </div>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
