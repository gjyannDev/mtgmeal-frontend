import FileUploadCompact from "@/components/compact-upload";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import type { FileMetadata, FileWithPreview } from "@/hooks/use-file-upload";
import { SelectField } from "@/my-components/form/SelectField";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import { useMemo } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import type { MealPlanCategoryFormValues } from "../../meal-plans.schema";

function deriveExistingFiles(
  images: MealPlanCategoryFormValues["thumbnailImages"],
): FileMetadata[] {
  return (images ?? []).reduce<FileMetadata[]>((acc, img) => {
    const entry = img as Record<string, unknown>;
    const hasUrl =
      typeof entry.url === "string" && (entry.url as string).length > 0;

    if (hasUrl) {
      const fileName =
        (entry.originalName as string) ??
        (img.file instanceof File ? img.file.name : img.file.name) ??
        "thumbnail.jpg";

      acc.push({
        id: img.id,
        name: fileName,
        size: (entry.sizeInKb as number)
          ? (entry.sizeInKb as number) * 1024
          : 0,
        type: (entry.mimeType as string) ?? "image/jpeg",
        url: entry.url as string,
      });
    }
    return acc;
  }, []);
}

export default function CategoryDetailsStep() {
  const {
    register,
    formState: { errors },
    control,
  } = useFormContext<MealPlanCategoryFormValues>();

  const thumbnailValues = useWatch({ control, name: "thumbnailImages" });

  const existingFiles = useMemo(
    () => deriveExistingFiles(thumbnailValues),
    // Only compute once on mount so initialFiles stays stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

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
                initialFiles={existingFiles}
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
