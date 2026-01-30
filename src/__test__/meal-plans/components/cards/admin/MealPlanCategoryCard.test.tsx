import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import MealPlanCategoryCard from "@/modules/meal-plans/components/cards/admin/MealPlanCategoryCard";

const mockPlanData = {
  id: "1",
  mealPlanName: "Weekly Healthy Plan",
  description: "A balanced weekly meal plan",
  status: "active",
};

describe("MealPlanCategoryCard", () => {
  it("renders meal plan name and description", () => {
    render(
      <MealPlanCategoryCard
        planData={mockPlanData}
      />
    );

    expect(
      screen.getByText("Weekly Healthy Plan")
    ).toBeInTheDocument();

    expect(
      screen.getByText("A balanced weekly meal plan")
    ).toBeInTheDocument();
  });

  it("displays the correct status text", () => {
    render(
      <MealPlanCategoryCard
        planData={mockPlanData}
      />
    );

    expect(
      screen.getByText("active")
    ).toBeInTheDocument();
  });

  it("renders Edit and Delete buttons", () => {
    render(
      <MealPlanCategoryCard
        planData={mockPlanData}
      />
    );

    expect(
      screen.getByTestId("meal-plan-card-edit-btn")
    ).toBeInTheDocument();

    expect(
      screen.getByTestId("meal-plan-card-delete-btn")
    ).toBeInTheDocument();
  });

  it("shows active status indicator styling", () => {
    const { container } = render(
      <MealPlanCategoryCard
        planData={mockPlanData}
      />
    );

    const statusIcon = container.querySelector(".text-active");
    expect(statusIcon).toBeTruthy();
  });

  it("shows destructive styling when status is inactive", () => {
    const inactivePlan = {
      ...mockPlanData,
      status: "inactive",
    };

    const { container } = render(
      <MealPlanCategoryCard
        planData={inactivePlan}
      />
    );

    const statusIcon = container.querySelector(".text-destructive");
    expect(statusIcon).toBeTruthy();
  });
});
