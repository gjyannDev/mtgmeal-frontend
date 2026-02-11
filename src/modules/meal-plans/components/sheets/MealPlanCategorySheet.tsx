import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import {
  MealPlanCategorySchema,
  type MealPlanCategoryFormValues,
} from "../../meal-plans.schema";
import {
  useCreateMealPlanCategory,
  useUpdateMealPlanCategory,
} from "../../queries/meal.plan.queries";
import type { MealPlanCategorySheetParams } from "../../types/meal.plan.types";
import CategoryDetailsStep from "../steps/CategoryDetailsStep";
import CategoryOptionsStep from "../steps/CategoryOptionsStep";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { transformMealPlanCategoryToFormValues } from "../../utils/meal.plan.utils";

const steps = ["Category Details", "Calorie & Pricing"];

export default function MealPlanCategorySheet({
  mode = "create",
  initialData,
  onClose,
}: MealPlanCategorySheetParams) {
  const [step, setStep] = useState(0);
  const isLastStep = step === steps.length - 1;
  const isUpdateMode = mode === "update";

  const defaultValues: MealPlanCategoryFormValues =
    isUpdateMode && initialData
      ? transformMealPlanCategoryToFormValues(initialData)
      : {
          mealPlanName: "",
          status: "active",
          description: "",
          thumbnailImages: [],
          dayBundles: [],
          options: [],
        };

  const form = useForm<MealPlanCategoryFormValues>({
    resolver: zodResolver(MealPlanCategorySchema),
    defaultValues,
    shouldUnregister: false,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    trigger,
  } = form;

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Meal Plan Category",
    onClose,
  });

  const { mutate: createMealPlan, isPending: isCreatingMealPlan } =
    useCreateMealPlanCategory();

  const { mutate: updateMealPlan, isPending: isUpdatingMealPlan } =
    useUpdateMealPlanCategory();

  const isMutating = isCreatingMealPlan || isUpdatingMealPlan;

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleOnSubmit = (data: MealPlanCategoryFormValues) => {
    if (isUpdateMode && initialData?._id) {
      updateMealPlan(
        { id: initialData._id, values: data },
        buildCallbacks("update", data.mealPlanName),
      );
    } else {
      createMealPlan(data, buildCallbacks("create", data.mealPlanName));
    }
  };

  const handleNext = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const isValid = await trigger([
      "mealPlanName",
      "status",
      "description",
      "thumbnailImages",
    ]);

    if (!isValid) return;

    setStep((prev) => prev + 1);
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={handleSubmit(handleOnSubmit)}
        className="flex flex-col gap-24 font-body"
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Step {step + 1} of {steps.length}
            </span>
            <span className="font-medium">{steps[step]}</span>
          </div>

          <div className={step === 0 ? "block" : "hidden"}>
            <CategoryDetailsStep />
          </div>
          <div className={step === 1 ? "block" : "hidden"}>
            <CategoryOptionsStep />
          </div>
        </div>

        <div className="flex justify-end items-center gap-2 font-body">
          {step === 0 ? (
            <Button
              type="button"
              data-testid="meal-plan-card-cancel-btn"
              variant="outline"
              size="sm"
              onClick={onClose}
            >
              Cancel
            </Button>
          ) : (
            <Button
              type="button"
              data-testid="meal-plan-card-back-btn"
              variant="outline"
              size="sm"
              onClick={handleBack}
              disabled={step === 0}
            >
              Back
            </Button>
          )}

          {isLastStep ? (
            <Button
              type="submit"
              data-testid="meal-plan-card-create-category-btn"
              size="sm"
              disabled={isSubmitting || isMutating}
            >
              {isMutating
                ? "Saving..."
                : isUpdateMode
                  ? "Update Category"
                  : "Create Category"}
            </Button>
          ) : (
            <Button
              type="button"
              data-testid="meal-plan-card-next-btn"
              size="sm"
              onClick={(e) => handleNext(e)}
              disabled={isSubmitting}
            >
              Next
            </Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}
