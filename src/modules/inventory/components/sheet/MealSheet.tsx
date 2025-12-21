import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import IngredientRow from "@/modules/inventory/components/row/IngredientRow";
import {
  MealWithPlanMacrosSchema,
  type MealWithPlanMacrosFormValues,
} from "@/modules/inventory/inventory.schema";
import {
  useAssignMacrosMealPlanMeal,
  useCreateMeal,
  useGetAllMealCategoryOptions,
  useGetItemOptions,
  useGetMealPlanMacrosById,
} from "@/modules/inventory/queries/inventory.queries";
import type { MealSheetParams } from "@/modules/inventory/types/inventory.types";
import { useGetAllMealPlanCategory } from "@/modules/meal-plans/queries/meal.plan.queries";
import { SelectField } from "@/my-components/form/StatusSelectField";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { useMemo } from "react";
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
      : initialData?.mealCategoryId?._id ?? "";
  const mealId = initialData?._id ?? "";

  console.log(mealId)

  console.log(initialData)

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
  const { data: macrosInitialEntries } = useGetMealPlanMacrosById(mealId);

  const formValues = useMemo<MealWithPlanMacrosFormValues>(() => {
    const macros = Array.isArray(macrosInitialEntries)
      ? macrosInitialEntries
      : macrosInitialEntries
      ? [
          {
            mealPlanCategoryId: macrosInitialEntries.mealPlanId,
            calories: macrosInitialEntries.nutritional?.calories ?? 0,
            protein: macrosInitialEntries.nutritional?.protein ?? 0,
            carbs: macrosInitialEntries.nutritional?.carbs ?? 0,
            fats: macrosInitialEntries.nutritional?.fats ?? 0,
          },
        ]
      : [];

    return {
      mealCategoryId: defaultMealCategoryId,
      mealName: initialData?.mealName ?? "",
      ingredientEntry: initialData?.ingredientEntry ?? [],
      mealPlanMacros: macros,
    };
  }, [defaultMealCategoryId, initialData, macrosInitialEntries]);

  const form = useForm<MealWithPlanMacrosFormValues>({
    resolver: zodResolver(MealWithPlanMacrosSchema),
    defaultValues: {
      mealCategoryId: defaultMealCategoryId,
      mealName: "",
      ingredientEntry: [],
      mealPlanMacros: [],
    },
    values: formValues,
    resetOptions: { keepDirtyValues: true, keepErrors: true },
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
    appendIngredients({
      ingredientId: "",
      ingredientName: "",
      quantity: 0,
      unit: "g",
    });
  };

  const handleOnInvalid = (
    formErrors: FieldErrors<MealWithPlanMacrosFormValues>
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
    };

    if (isEditMode) {
      if (!initialData?._id) {
        toast.error("Missing meal ID", TOAST_OPTS);
        return;
      }

      //Call the mutate function in here for update
      await assignMacros(
        {
          mealId: initialData._id,
          entries: data.mealPlanMacros ?? [],
        },
        buildCallbacks("update", data.mealName)
      );
      return;
    }

    const createdMeal = await createMeal(
      mealPayload,
      buildCallbacks("create", data.mealName)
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
                  `mealPlanMacros.${index}.mealPlanCategoryId`
                );
                const selectedPlan = mealPlanCategories?.find(
                  (c) => c._id === selectedId
                );

                return (
                  <Card key={field.id} className="shadow-sm border-0">
                    <CardHeader className="flex flex-row items-end justify-between space-y-0 p-5">
                      <div className="flex-1">
                        <SelectField
                          name={`mealPlanMacros.${index}.mealPlanCategoryId`}
                          label="Meal Plan Category"
                          control={control}
                          placeholder="Select meal plan"
                          options={[
                            ...(selectedPlan
                              ? [
                                  {
                                    label: selectedPlan.mealPlanName,
                                    value: selectedPlan._id,
                                  },
                                ]
                              : []),
                            ...availablePlanOptions,
                          ]}
                          error={
                            errors.mealPlanMacros?.[index]?.mealPlanCategoryId
                              ?.message
                          }
                          fullWidth
                          isClearable
                        />
                      </div>
                      <Button
                        data-testid="remove-macros-btn"
                        variant="ghost"
                        size="icon"
                        type="button"
                        onClick={() => removeMacros(index)}
                        className="shrink-0"
                      >
                        <Trash2Icon className="h-4 w-4" />
                      </Button>
                    </CardHeader>

                    {!!selectedId && (
                      <CardContent>
                        <div className="grid grid-cols-2 gap-3">
                          <TextField
                            name={`mealPlanMacros.${index}.calories`}
                            label="Calories (kcal)"
                            type="number"
                            placeholder="0"
                            register={register}
                            registerOptions={{ valueAsNumber: true }}
                            error={
                              errors.mealPlanMacros?.[index]?.calories?.message
                            }
                          />
                          <TextField
                            name={`mealPlanMacros.${index}.protein`}
                            label="Protein (g)"
                            type="number"
                            placeholder="0"
                            register={register}
                            registerOptions={{ valueAsNumber: true }}
                            error={
                              errors.mealPlanMacros?.[index]?.protein?.message
                            }
                          />
                          <TextField
                            name={`mealPlanMacros.${index}.carbs`}
                            label="Carbs (g)"
                            type="number"
                            placeholder="0"
                            register={register}
                            registerOptions={{ valueAsNumber: true }}
                            error={
                              errors.mealPlanMacros?.[index]?.carbs?.message
                            }
                          />
                          <TextField
                            name={`mealPlanMacros.${index}.fats`}
                            label="Fats (g)"
                            type="number"
                            placeholder="0"
                            register={register}
                            registerOptions={{ valueAsNumber: true }}
                            error={
                              errors.mealPlanMacros?.[index]?.fats?.message
                            }
                          />
                        </div>
                      </CardContent>
                    )}
                  </Card>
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
            <div>
              {ingredientsFields.map((field, index) => (
                <IngredientRow
                  key={field.id}
                  fieldId={field.id}
                  index={index}
                  itemOptions={itemOptions ?? []}
                  onRemove={() => removeIngredients(index)}
                />
              ))}
            </div>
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
