import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import {
  MealCategorySchema,
  type MealCategoryFormValues,
} from "@/modules/inventory/inventory.schema";
import {
  useCreateMealCategory,
  useUpdateMealCategory,
} from "@/modules/inventory/queries/inventory.queries";
import type { MealCategorySheetParams } from "@/modules/inventory/types/inventory.types";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const TOAST_OPTS = {
  position: "bottom-left" as const,
  duration: 3000,
  visibleToasts: 3,
};

export default function MealCategorySheet({
  mode,
  initialData,
  onClose,
}: MealCategorySheetParams) {
  const isEditMode = mode === "edit";

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Meal Category",
    onClose,
  });

  const form = useForm({
    resolver: zodResolver(MealCategorySchema),
    defaultValues: {
      name: initialData?.name ?? "",
      description: initialData?.description ?? "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const { mutate: createMealCategory, isPending: isMealCategoryCreating } =
    useCreateMealCategory();
  const { mutate: updateMealCategory, isPending: isMealCategoryUpdating } =
    useUpdateMealCategory();

  const handleOnSubmit = (data: MealCategoryFormValues) => {
    if (isEditMode) {
      if (!initialData?._id) {
        toast.error("Missing meal ID", TOAST_OPTS);
        return;
      }

      updateMealCategory(
        {
          id: initialData._id,
          values: data,
        },
        buildCallbacks("update", data.name)
      );

      return;
    }

    createMealCategory(data, buildCallbacks("create", data.name));
  };

  return (
    <form
      onSubmit={handleSubmit(handleOnSubmit)}
      className="flex flex-col gap-24 font-body"
    >
      <FieldSet>
        <FieldGroup className="flex flex-col gap-3">
          <TextField
            name="name"
            label="Meal Category Name"
            placeholder="Enter category name"
            register={register}
            error={errors.name?.message}
          />

          <TextAreaField
            name="description"
            label="Description"
            placeholder="Add description here...."
            description="Add details about the meal category."
            register={register}
            error={errors.description?.message}
          />
        </FieldGroup>
      </FieldSet>
      <div className="flex justify-end gap-2">
        <Button
          data-testid="create-category-cancel-btn"
          type="button"
          variant="outline"
          onClick={onClose}
          size="sm"
        >
          Cancel
        </Button>
        <Button
          data-testid="submit-item-btn"
          type="submit"
          size="sm"
          disabled={isMealCategoryCreating || isMealCategoryUpdating}
        >
          {isEditMode
            ? isMealCategoryUpdating
              ? "Saving..."
              : "Save Changes"
            : isMealCategoryCreating
            ? "Saving..."
            : "Create Meal Category"}
        </Button>
      </div>
    </form>
  );
}
