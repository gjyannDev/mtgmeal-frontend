import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FormProvider, useForm } from "react-hook-form";
import CategoryDetailsStep from "@/modules/meal-plans/components/steps/CategoryDetailsStep";
import type { MealPlanCategoryFormValues } from "@/modules/meal-plans/meal-plans.schema";

function renderWithForm() {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    const methods = useForm<MealPlanCategoryFormValues>({
      defaultValues: {
        mealPlanName: "",
        status: undefined,
        description: "",
        thumbnailImages: [],
      },
    });

    return <FormProvider {...methods}>{children}</FormProvider>;
  };

  return render(
    <Wrapper>
      <CategoryDetailsStep />
    </Wrapper>
  );
}

describe("CategoryDetailsStep", () => {
  it("renders all category detail fields", () => {
    renderWithForm();

    expect(
      screen.getByLabelText(/meal plan name/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("combobox", { name: /status/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/meal plan description/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/thumbnail images/i)
    ).toBeInTheDocument();
  });
});
