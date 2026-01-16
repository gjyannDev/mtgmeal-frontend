import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormProvider, useForm } from "react-hook-form";
import CategoryOptionsStep from "@/modules/meal-plans/components/steps/CategoryOptionsStep";
import type { MealPlanCategoryFormValues } from "@/modules/meal-plans/meal-plans.schema";

function renderWithForm(
  defaultValues?: Partial<MealPlanCategoryFormValues>
) {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    const methods = useForm<MealPlanCategoryFormValues>({
      defaultValues: {
        dayBundles: [],
        options: [],
        ...defaultValues,
      },
    });

    return <FormProvider {...methods}>{children}</FormProvider>;
  };

  return render(
    <Wrapper>
      <CategoryOptionsStep />
    </Wrapper>
  );
}

describe("CategoryOptionsStep", () => {
  it("renders section headings", () => {
    renderWithForm();

    expect(
      screen.getByText("Day Bundles")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Calorie & Prices")
    ).toBeInTheDocument();
  });

  it("adds a day bundle when plus button is clicked", async () => {
    const user = userEvent.setup();

    renderWithForm();

    
    await user.click(
        screen.getByTestId("add-day-bundle-button")
    );

    expect(
      screen.getByPlaceholderText("Days")
    ).toBeInTheDocument();
  });

  it("removes a day bundle", async () => {
    const user = userEvent.setup();

    renderWithForm({
      dayBundles: [{ days: 7 }],
    });

    await user.click(
        screen.getByTestId("remove-day-bundle-btn")
    );

    expect(
      screen.queryByPlaceholderText("Days")
    ).not.toBeInTheDocument();
  });

  it("adds an option with calories and meals per day fields", async () => {
    const user = userEvent.setup();

    renderWithForm({
      dayBundles: [{ days: 7 }],
    });

    await user.click(
        screen.getByTestId("add-option-btn")
    );

    expect(
      screen.getByText("Option 1")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Calories")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Meals Per Day")
    ).toBeInTheDocument();
  });

  it("renders price fields based on day bundles", async () => {
    const user = userEvent.setup();

    renderWithForm({
      dayBundles: [{ days: 7 }, { days: 14 }],
    });

    await user.click(
        screen.getByTestId("add-option-btn")
    );

    expect(
      screen.getByLabelText("7 days")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("14 days")
    ).toBeInTheDocument();
  });

  it("removes an option", async () => {
    const user = userEvent.setup();

    renderWithForm({
      dayBundles: [{ days: 7 }],
      options: [
        {
          label: "Option 1",
          calories: 500,
          mealsPerDay: 3,
          pricesPerBundle: [{ days: 7, price: 1000 }],
        },
      ],
    });

    expect(
      screen.getByText("Option 1")
    ).toBeInTheDocument();

    await user.click(
        screen.getByTestId("remove-option-btn")
    );

    expect(
      screen.queryByText("Option 1")
    ).not.toBeInTheDocument();
  });
});
