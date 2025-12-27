import FileUploadCompact from "@/components/compact-upload";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import type { FileWithPreview } from "@/hooks/use-file-upload";
import { SelectField } from "@/my-components/form/StatusSelectField";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import { Controller, useFormContext } from "react-hook-form";
import type { MealPlanCategoryFormValues } from "../../meal-plans.schema";

export default function CategoryDetailsStep() {
  const {
    register,
    formState: { errors },
    control,
  } = useFormContext<MealPlanCategoryFormValues>();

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
          width="w-[172px]"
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

        {/* Thumbnail Images */}
        <Controller
          name="thumbnailImages"
          control={control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel>Thumbnail Images</FieldLabel>
              <FileUploadCompact
                maxFiles={4}
                accept="image/*"
                multiple
                onFilesChange={(files: FileWithPreview[]) => {
                  queueMicrotask(() => field.onChange(files));
                }}
              />
              <FieldError>
                {
                  (errors.thumbnailImages?.message ??
                    fieldState.error?.message) as string
                }
              </FieldError>
            </Field>
          )}
        />
      </FieldGroup>
    </FieldSet>
  );
}
