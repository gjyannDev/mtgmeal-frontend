import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MealPlanPageCard from "@/modules/meal-plans/components/cards/customer/MealPlanPageCard";
import { navigate } from "@/lib/navigation";

vi.mock("@/lib/navigation", () => ({
  navigate: vi.fn(),
}));

const mockPlanData = {
  _id: "123",
  mealPlanName: "Lifestyle",
  status: "active" as const,
  description: "A lifestyle meal plan",
  thumbnailImages: [{ url: "https://example.com/image.jpg" }],
  dayBundles: [5],
  options: [
    {
      label: "Standard",
      calories: 1200,
      mealsPerDay: 3,
      pricesPerBundle: [{ days: 5, price: 100 }],
    },
  ],
  createdAt: "2025-01-01T00:00:00.000Z",
  updatedAt: "2025-01-01T00:00:00.000Z",
};

describe("MealPlanPageCard", () => {
  it("renders meal plan name", () => {
    render(<MealPlanPageCard planData={mockPlanData} />);

    expect(screen.getByText("Lifestyle")).toBeInTheDocument();
  });

  it("renders thumbnail image with correct src", () => {
    render(<MealPlanPageCard planData={mockPlanData} />);

    const image = screen.getByRole("img") as HTMLImageElement;

    expect(image).toBeInTheDocument();
    expect(image.src).toContain(mockPlanData.thumbnailImages[0].url);
  });

  it("navigates to meal plan details page on click", async () => {
    const user = userEvent.setup();

    render(<MealPlanPageCard planData={mockPlanData} />);

    await user.click(screen.getByText("Lifestyle"));

    expect(navigate).toHaveBeenCalledWith(`/meal-plans/${mockPlanData._id}`);
  });

  it("renders arrow icon", () => {
    const { container } = render(<MealPlanPageCard planData={mockPlanData} />);

    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
