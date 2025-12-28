import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { useForm, FormProvider } from "react-hook-form";
import CategoryDetailsStep from "@/modules/meal-plans/components/steps/CategoryDetailsStep";
import type { MealPlanCategoryFormValues } from "@/modules/meal-plans/meal-plans.schema";

function renderWithForm(
  defaultValues?: Partial<MealPlanCategoryFormValues>
) {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    const methods = useForm<MealPlanCategoryFormValues>({
      defaultValues,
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
      screen.getByText(/status/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/meal plan description/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/thumbnail images/i)
    ).toBeInTheDocument();
  });

  it("displays validation error messages from form context", async () => {
    renderWithForm({
      mealPlanName: "",
      status: "active",
      description: "",
      thumbnailImages: [],
    });

    expect(
      screen.queryByText(/required/i)
    ).not.toBeNull();
  });
});
