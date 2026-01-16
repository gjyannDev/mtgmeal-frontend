vi.mock("react-hook-form", async () => {
  const actual = await vi.importActual<any>("react-hook-form");

  return {
    ...actual,
    useForm: () => ({
      ...actual.useForm(),
      handleSubmit: (fn: any) => fn,
      trigger: vi.fn().mockResolvedValue(true), // 👈 IMPORTANT
      formState: { isSubmitting: false },
    }),
    FormProvider: ({ children }: any) => <form>{children}</form>,
  };
});

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MealPlanCategorySheet from "@/modules/meal-plans/components/sheets/MealPlanCategorySheet";
import { toast } from "sonner";

vi.mock(
  "@/modules/meal-plans/components/steps/CategoryDetailsStep",
  () => ({
    default: () => <div>Category Details Step</div>,
  })
);

vi.mock(
  "@/modules/meal-plans/components/steps/CategoryOptionsStep",
  () => ({
    default: () => <div>Category Options Step</div>,
  })
);

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const mutateMock = vi.fn();

vi.mock(
  "@/modules/meal-plans/hooks/meal-plans.hooks",
  () => ({
    useCreateMealPlanCategory: () => ({
      mutate: mutateMock,
      isPending: false,
    }),
  })
);

const onCloseMock = vi.fn();

describe("MealPlanCategorySheet", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders initial step and cancel button", () => {
    render(<MealPlanCategorySheet onClose={onCloseMock} />);

    expect(
      screen.getByText("Step 1 of 2")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Category Details")
    ).toBeInTheDocument();

    expect(
      screen.getByTestId("meal-plan-card-cancel-btn")
    ).toBeInTheDocument();
  });

  it("calls onClose when cancel is clicked", async () => {
    const user = userEvent.setup();

    render(<MealPlanCategorySheet onClose={onCloseMock} />);

    await user.click(
      screen.getByTestId("meal-plan-card-cancel-btn")
    );

    expect(onCloseMock).toHaveBeenCalled();
  });

  it("moves to next step when Next is clicked and validation passes", async () => {
    const user = userEvent.setup();

    render(<MealPlanCategorySheet onClose={onCloseMock} />);

    await user.click(
      screen.getByTestId("meal-plan-card-next-btn")
    );

    expect(
      screen.getByText("Step 2 of 2")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Calorie & Pricing")
    ).toBeInTheDocument();
  });

  it("goes back to step 1 when Back is clicked", async () => {
    const user = userEvent.setup();

    render(<MealPlanCategorySheet onClose={onCloseMock} />);

    await user.click(
      screen.getByTestId("meal-plan-card-next-btn")
    );

    await user.click(
      screen.getByTestId("meal-plan-card-back-btn")
    );

    expect(
      screen.getByText("Step 1 of 2")
    ).toBeInTheDocument();
  });

  it("shows submit button on last step", async () => {
    const user = userEvent.setup();

    render(<MealPlanCategorySheet onClose={onCloseMock} />);

    await user.click(
      screen.getByTestId("meal-plan-card-next-btn")
    );

    expect(
      screen.getByTestId("meal-plan-card-create-category-btn")
    ).toBeInTheDocument();
  });

  it("calls create mutation and closes on success", async () => {
    const user = userEvent.setup();

    mutateMock.mockImplementation((_data, { onSuccess }) => {
      onSuccess();
    });

    render(<MealPlanCategorySheet onClose={onCloseMock} />);

    await user.click(
      screen.getByTestId("meal-plan-card-next-btn")
    );

    await user.click(
      screen.getByTestId("meal-plan-card-create-category-btn")
    );

    expect(mutateMock).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalled();
    expect(onCloseMock).toHaveBeenCalled();
  });
});
