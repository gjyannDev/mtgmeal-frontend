import { FieldGroup, FieldSet } from "@/components/ui/field";
import { SelectField } from "@/my-components/form/StatusSelectField";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import { useFormContext } from "react-hook-form";
import type { MealPlanCategoryType } from "../../meal-plans.schema";

export default function CategoryDetailsStep() {
  const {
    register,
    formState: { errors },
    control,
  } = useFormContext<MealPlanCategoryType>();

  return (
    <FieldSet>
      <FieldGroup className="flex flex-row gap-2">
        {/* Meal Plan Name */}
        <TextField
          name="mealPlanName"
          label="Meal Plan Name"
          placeholder="Enter meal plan name"
          register={register}
          error={errors.mealPlanName?.message}
        />

        {/* Status */}
        <SelectField
          name="status"
          label="Status"
          control={control}
          placeholder="Select status"
          options={[
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
          ]}
          error={errors.status?.message}
        />
      </FieldGroup>
      <FieldGroup>
        {/* Description */}
        <TextAreaField
          name="description"
          label="Meal Plan Description"
          placeholder="Describe this meal plan..."
          description="Add details about the meal plan."
          register={register}
          error={errors.description?.message}
        />
      </FieldGroup>
    </FieldSet>
  );
}
