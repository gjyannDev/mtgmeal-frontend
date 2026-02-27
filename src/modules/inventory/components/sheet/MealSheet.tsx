import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { AddIngredientDialog } from "@/modules/inventory/components/dialog/AddIngredientDialog";
import IngredientListItem from "@/modules/inventory/components/row/IngredientListItem";
import MacrosRow from "@/modules/inventory/components/row/MacrosRow";
import {
  MealWithPlanMacrosSchema,
  type MealWithPlanMacrosFormValues,
} from "@/modules/inventory/inventory.schema";
import {
  useAssignMacrosMealPlanMeal,
  useCreateMeal,
  useGetAllMacrosPerMealId,
  useGetAllMealCategoryOptions,
  useGetItemOptions,
  useUpdateMacrosMealPlanMeal,
  useUpdateMeal,
} from "@/modules/inventory/queries/inventory.queries";
import type { MealSheetParams } from "@/modules/inventory/types/inventory.types";
import { useGetAllMealPlanCategory } from "@/modules/meal-plans/queries/meal.plan.queries";
import { MultiSelectTagField } from "@/my-components/form/MultiSelectTagField";
import { SelectField } from "@/my-components/form/SelectField";
import { TextField } from "@/my-components/form/TextField";
import { ALLERGEN_TAGS } from "@/constants/allergenTags";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon } from "lucide-react";
import { useMemo, useState } from "react";
import {
  FormProvider,
  useFieldArray,
  useForm,
  type FieldErrors,
} from "react-hook-form";
import { toast } from "sonner";

const TOAST_OPTS = {
  position: "bottom-left" as const,
  duration: 3000,
  visibleToasts: 3,
};

export default function MealSheet({
  mode,
  initialData,
  onClose,
}: MealSheetParams) {
  const isEditMode = mode === "edit";
  const defaultMealCategoryId =
    typeof initialData?.mealCategoryId === "string"
      ? initialData.mealCategoryId
      : (initialData?.mealCategoryId?._id ?? "");
  const mealId = initialData?._id ?? "";

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Meal",
    onClose,
  });

  const { data: mealCategoryOptions } = useGetAllMealCategoryOptions();
  const { data: mealPlanCategories } = useGetAllMealPlanCategory();
  const { data: itemOptions } = useGetItemOptions();
  const { mutateAsync: createMeal, isPending: isCreatingMeal } =
    useCreateMeal();
  const { mutateAsync: assignMacros, isPending: isAssigningMacros } =
    useAssignMacrosMealPlanMeal();
  const { data: macrosInitialsEntries } = useGetAllMacrosPerMealId(mealId);
  const { mutateAsync: updateMeal } = useUpdateMeal();
  const { mutateAsync: updateMacro } = useUpdateMacrosMealPlanMeal();

  const [isAddIngredientOpen, setIsAddIngredientOpen] = useState(false);
  const [editIngredientIndex, setEditIngredientIndex] = useState<number | null>(
    null,
  );

  const formValues = useMemo<MealWithPlanMacrosFormValues>(() => {
    const macros = (macrosInitialsEntries ?? []).map((m) => ({
      mealPlanCategoryId: m.mealPlanId,
      calories: m.nutritional?.calories ?? 0,
      protein: m.nutritional?.protein ?? 0,
      carbs: m.nutritional?.carbs ?? 0,
      fats: m.nutritional?.fats ?? 0,
    }));

    return {
      mealCategoryId: defaultMealCategoryId,
      mealName: initialData?.mealName ?? "",
      ingredientEntry: initialData?.ingredientEntry ?? [],
      allergenTags: initialData?.allergenTags ?? [],
      mealPlanMacros: macros,
    };
  }, [defaultMealCategoryId, initialData, macrosInitialsEntries]);

  const form = useForm<MealWithPlanMacrosFormValues>({
    resolver: zodResolver(MealWithPlanMacrosSchema),
    defaultValues: {
      mealCategoryId: defaultMealCategoryId,
      mealName: initialData?.mealName ?? "",
      ingredientEntry: initialData?.ingredientEntry ?? [],
      allergenTags: initialData?.allergenTags ?? [],
      mealPlanMacros: [],
    },
    values: formValues,
    resetOptions: { keepErrors: true },
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    watch,
  } = form;

  const {
    fields: macrosFields,
    append: appendMacros,
    remove: removeMacros,
  } = useFieldArray({
    name: "mealPlanMacros",
    control,
  });

  const {
    fields: ingredientsFields,
    append: appendIngredients,
    remove: removeIngredients,
    update: updateIngredient,
  } = useFieldArray({
    name: "ingredientEntry",
    control,
  });

  const selectedPlanIds =
    watch("mealPlanMacros")?.map((e) => e.mealPlanCategoryId) ?? [];

  const availablePlanOptions =
    mealPlanCategories
      ?.filter((c) => !selectedPlanIds.includes(c._id))
      .map((c) => ({ label: c.mealPlanName, value: c._id })) ?? [];

  const handleAppendMacros = () => {
    if (mealPlanCategories && macrosFields.length >= mealPlanCategories.length)
      return;

    appendMacros({
      mealPlanCategoryId: "",
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
    });
  };

  const handleAppendIngredients = () => {
    setEditIngredientIndex(null);
    setIsAddIngredientOpen(true);
  };

  const handleOnInvalid = (
    formErrors: FieldErrors<MealWithPlanMacrosFormValues>,
  ) => {
    const ingredientArrayError =
      formErrors.ingredientEntry?.message ??
      formErrors.ingredientEntry?.root?.message;

    const macrosArrayError =
      formErrors.mealPlanMacros?.message ??
      formErrors.mealPlanMacros?.root?.message;

    if (ingredientArrayError)
      toast.error(String(ingredientArrayError), TOAST_OPTS);
    if (macrosArrayError) toast.error(String(macrosArrayError), TOAST_OPTS);

    if (!ingredientArrayError && !macrosArrayError) {
      toast.error("Please fix the highlighted fields.", TOAST_OPTS);
    }
  };

  const handleOnSubmit = async (data: MealWithPlanMacrosFormValues) => {
    const mealPayload = {
      mealCategoryId: data.mealCategoryId,
      mealName: data.mealName,
      ingredientEntry: data.ingredientEntry,
      allergenTags: data.allergenTags,
    };

    if (isEditMode) {
      if (!initialData?._id) {
        toast.error("Missing meal ID", TOAST_OPTS);
        return;
      }

      const updatedMeal = await updateMeal(
        { id: initialData._id, values: mealPayload },
        buildCallbacks("update", data.mealName),
      );

      const entries = data.mealPlanMacros ?? [];

      // Map existing macros for this meal by mealPlanId -> macro _id
      const existingMap = new Map<string, string>();
      const initialMacros = Array.isArray(macrosInitialsEntries)
        ? macrosInitialsEntries
        : [];
      initialMacros.forEach((m) => existingMap.set(m.mealPlanId, m._id));

      const updates = entries.filter((e) =>
        existingMap.has(e.mealPlanCategoryId),
      );
      const creates = entries.filter(
        (e) => !existingMap.has(e.mealPlanCategoryId),
      );

      await Promise.all(
        updates.map((e) =>
          updateMacro({
            id: existingMap.get(e.mealPlanCategoryId)!,
            values: { mealId: updatedMeal._id, entries: [e] },
          }),
        ),
      );

      // Create new macros for new plan selections
      if (creates.length) {
        await assignMacros({ mealId: updatedMeal._id, entries: creates });
      }

      return;
    }

    const createdMeal = await createMeal(
      mealPayload,
      buildCallbacks("create", data.mealName),
    );

    await assignMacros({
      mealId: createdMeal?._id ?? "",
      entries: data.mealPlanMacros ?? [],
    });
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={handleSubmit(handleOnSubmit, handleOnInvalid)}
        className="flex flex-col gap-24 font-body"
      >
        <FieldSet>
          <FieldGroup className="flex flex-col gap-3">
            <div className="flex flex-col gap">
              <h1 className="font-display">Meal Details</h1>
              <p className="font-body text-sm text-black-secondary">
                Enter details of your meal.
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
                label="Meal Category"
                control={control}
                placeholder="Select category"
                options={mealCategoryOptions ?? []}
                error={errors.mealCategoryId?.message}
                fullWidth
                isClearable
              />
            </div>
            <MultiSelectTagField
              name="allergenTags"
              label="Allergen Tags"
              control={control}
              options={ALLERGEN_TAGS.map((t) => ({
                value: t,
                label: t.charAt(0).toUpperCase() + t.slice(1),
              }))}
              description="Select allergens present in this meal"
            />
          </FieldGroup>
          <FieldGroup className="flex flex-col gap-3">
            <div className="flex flex-row justify-between">
              <div className="flex flex-col gap">
                <h1 className="font-display">
                  Nutritional Details ( Per Plan )
                </h1>
                <p className="font-body text-sm text-black-secondary">
                  Set nutritional information per meal plan.
                </p>
              </div>
              <Button
                type="button"
                data-testid="add-macros-btn"
                size="sm"
                onClick={handleAppendMacros}
              >
                <PlusIcon />
              </Button>
            </div>
            {errors.mealPlanMacros?.message && (
              <p className="text-red-500 text-sm mt-1">
                {errors.mealPlanMacros.message as string}
              </p>
            )}
            <div className="space-y-4">
              {macrosFields.map((field, index) => {
                const selectedId = watch(
                  `mealPlanMacros.${index}.mealPlanCategoryId`,
                );
                const selectedPlan = mealPlanCategories?.find(
                  (c) => c._id === selectedId,
                );

                return (
                  <MacrosRow
                    key={field.id}
                    fieldId={field.id}
                    index={index}
                    selectedId={selectedId ?? ""}
                    selectedPlan={selectedPlan}
                    availablePlanOptions={availablePlanOptions}
                    onRemove={() => removeMacros(index)}
                  />
                );
              })}
            </div>
          </FieldGroup>
          <FieldGroup>
            <div className="flex flex-row justify-between">
              <div className="flex flex-col gap">
                <h1 className="font-display">Ingredients Entry</h1>
                <p className="font-body text-sm text-black-secondary">
                  Set ingredients for the meal.
                </p>
              </div>
              <Button
                type="button"
                data-testid="add-ing-btn"
                size="sm"
                onClick={handleAppendIngredients}
              >
                <PlusIcon />
              </Button>
            </div>
            {errors.ingredientEntry?.message && (
              <p className="text-red-500 text-sm mt-1">
                {errors.ingredientEntry.message as string}
              </p>
            )}
            <div className="flex flex-col gap-2">
              {ingredientsFields.length === 0 ? (
                <p className="text-sm text-black-secondary font-body py-2">
                  No ingredients added yet.
                </p>
              ) : (
                ingredientsFields.map((field, index) => (
                  <IngredientListItem
                    key={field.id}
                    ingredient={watch(`ingredientEntry.${index}`)}
                    itemOptions={itemOptions ?? []}
                    onRemove={() => removeIngredients(index)}
                    onEdit={() => {
                      setEditIngredientIndex(index);
                      setIsAddIngredientOpen(true);
                    }}
                    mode={isEditMode ? "edit" : "add"}
                  />
                ))
              )}
            </div>
            <AddIngredientDialog
              open={isAddIngredientOpen}
              onClose={() => {
                setIsAddIngredientOpen(false);
                setEditIngredientIndex(null);
              }}
              onAdd={(ingredient) => {
                if (editIngredientIndex !== null) {
                  updateIngredient(editIngredientIndex, ingredient);
                } else {
                  appendIngredients(ingredient);
                }
              }}
              itemOptions={itemOptions ?? []}
              initialData={
                editIngredientIndex !== null
                  ? watch(`ingredientEntry.${editIngredientIndex}`)
                  : undefined
              }
            />
          </FieldGroup>
        </FieldSet>
        <div className="flex justify-end gap-2">
          <Button
            data-testid="create-meal-cancel-btn"
            type="button"
            variant="outline"
            onClick={onClose}
            size="sm"
          >
            Cancel
          </Button>
          <Button
            data-testid="create-meal-btn"
            type="submit"
            size="sm"
            disabled={isCreatingMeal || isAssigningMacros}
          >
            {mode === "create" ? "Create Meal" : "Update Meal"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
