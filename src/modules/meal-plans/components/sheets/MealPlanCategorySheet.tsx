import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateMealPlanCategory } from "../../hooks/meal-plans.hooks";
import {
  MealPlanCategorySchema,
  type MealPlanCategoryFormValues,
} from "../../meal-plans.schema";
import type { MealPlanCategorySheetParams } from "../../types/meal-plan.category.types";
import CategoryDetailsStep from "../steps/CategoryDetailsStep";
import CategoryOptionsStep from "../steps/CategoryOptionsStep";

const steps = ["Category Details", "Calorie & Pricing"];

export default function MealPlanCategorySheet({
  onClose,
}: MealPlanCategorySheetParams) {
  const [step, setStep] = useState(0);
  const isLastStep = step === steps.length - 1;

  const form = useForm<MealPlanCategoryFormValues>({
    resolver: zodResolver(MealPlanCategorySchema),
    defaultValues: {
      mealPlanName: "",
      status: "active",
      description: "",
      thumbnailImages: [],
      dayBundles: [],
      options: [],
    },
    shouldUnregister: false,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    trigger,
  } = form;

  const { mutate: createMealPlan, isPending: isCreatingMealPlan } =
    useCreateMealPlanCategory();

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleOnSubmit = (data: MealPlanCategoryFormValues) => {
    createMealPlan(data, {
      onSuccess: async () => {
        toast.success("Meal Plan Created", {
          description: `${data.mealPlanName} has been successfully added to your meal plan catalog.`,
        });
        onClose();
      },
      onError: () => {
        toast.error("Creation Failed", {
          description:
            "The meal plan could not be created. Please try again or check the required fields.",
        });
      },
    });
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
            <Button type="button" data-testid="meal-plan-card-cancel-btn" variant="outline" size="sm" onClick={onClose}>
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
              disabled={isSubmitting || isCreatingMealPlan}
            >
              {isCreatingMealPlan ? "Saving..." : "Create Category"}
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
