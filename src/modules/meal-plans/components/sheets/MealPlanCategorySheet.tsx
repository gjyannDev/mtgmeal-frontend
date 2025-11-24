import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import {
  MealPlanCategorySchema,
  type MealPlanCategoryType,
} from "../../meal-plans.schema";
import CategoryDetailsStep from "../steps/CategoryDetailsStep";

const steps = ["Category Details", "Calorie & Pricing"];

export default function MealPlanCategorySheet() {
  const [step, setStep] = useState(0);
  const isLastStep = step === steps.length - 1;

  const form = useForm<MealPlanCategoryType>({
    resolver: zodResolver(MealPlanCategorySchema),
    defaultValues: {
      mealPlanName: "",
      status: "active",
      description: "",
      thumbnailImages: [],
      dayBundles: [],
      options: [],
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleOnSubmit = (data: MealPlanCategoryType) => {
    if (!isLastStep) {
      setStep((prev) => prev + 1);
      return;
    }

    console.log(data);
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

          {step === 0 && <CategoryDetailsStep />}
        </div>

        <div className="flex justify-end items-center gap-2 font-body">
          {step === 0 ? (
            <Button type="button" variant="outline" size="sm">
              Cancel
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleBack}
              disabled={step === 0}
            >
              Back
            </Button>
          )}

          <Button type="submit" size="sm" disabled={isSubmitting}>
            {isLastStep ? "Create Category" : "Next"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
