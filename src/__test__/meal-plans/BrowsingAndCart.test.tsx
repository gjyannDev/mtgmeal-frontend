import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// ── Pages under test ───────────────────────────────────────────────
import MealPlansPage from "@/modules/meal-plans/pages/customer/MealPlansPage";
import MealPlanDetailsPage from "@/modules/meal-plans/pages/customer/MealPlanDetailsPage";
import YourCartPage from "@/modules/meal-plans/pages/customer/YourCartPage";

// ── Mock data ──────────────────────────────────────────────────────

const mockMealPlans = [
  {
    _id: "plan-001",
    mealPlanName: "Balanced Diet Plan",
    status: "active" as const,
    description: "A balanced plan for daily wellness.",
    thumbnailImages: [
      { url: "https://example.com/balanced.jpg", originalName: "balanced.jpg" },
    ],
    dayBundles: [5, 10],
    options: [
      {
        label: "Standard",
        calories: 1500,
        mealsPerDay: 3,
        pricesPerBundle: [
          { days: 5, price: 2500 },
          { days: 10, price: 4500 },
        ],
      },
      {
        label: "Premium",
        calories: 2000,
        mealsPerDay: 4,
        pricesPerBundle: [
          { days: 5, price: 3500 },
          { days: 10, price: 6500 },
        ],
      },
    ],
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
  },
  {
    _id: "plan-002",
    mealPlanName: "High Protein Plan",
    status: "active" as const,
    description: "Protein-packed meals for performance.",
    thumbnailImages: [
      { url: "https://example.com/protein.jpg", originalName: "protein.jpg" },
    ],
    dayBundles: [5, 10, 15],
    options: [
      {
        label: "Standard",
        calories: 1800,
        mealsPerDay: 3,
        pricesPerBundle: [
          { days: 5, price: 3000 },
          { days: 10, price: 5500 },
          { days: 15, price: 7500 },
        ],
      },
    ],
    createdAt: "2025-01-02T00:00:00.000Z",
    updatedAt: "2025-01-02T00:00:00.000Z",
  },
  {
    _id: "plan-003",
    mealPlanName: "Inactive Plan",
    status: "inactive" as const,
    description: "This plan is no longer available.",
    thumbnailImages: [
      { url: "https://example.com/inactive.jpg", originalName: "inactive.jpg" },
    ],
    dayBundles: [5],
    options: [
      {
        label: "Basic",
        calories: 1200,
        mealsPerDay: 2,
        pricesPerBundle: [{ days: 5, price: 1500 }],
      },
    ],
    createdAt: "2025-01-03T00:00:00.000Z",
    updatedAt: "2025-01-03T00:00:00.000Z",
  },
];

const mockCartItems = [
  {
    id: "cart-item-001",
    mealPlanId: "plan-001",
    mealPlanName: "Balanced Diet Plan",
    optionLabel: "Standard",
    days: 5,
    calories: 1500,
    mealsPerDay: 3,
    unitPrice: 2500,
    quantity: 1,
    imageUrl: "https://example.com/balanced.jpg",
    deliveryWindow: "AM",
    deliveryType: "local_delivery",
    label: "me",
    startDate: "January 13, 2025",
  },
  {
    id: "cart-item-002",
    mealPlanId: "plan-002",
    mealPlanName: "High Protein Plan",
    optionLabel: "Standard",
    days: 10,
    calories: 1800,
    mealsPerDay: 3,
    unitPrice: 5500,
    quantity: 1,
    imageUrl: "https://example.com/protein.jpg",
    deliveryWindow: "PM",
    deliveryType: "store_pickup",
    label: "John",
    startDate: "January 20, 2025",
  },
];

// ── Mocks ──────────────────────────────────────────────────────────

const mockNavigate = vi.fn();
vi.mock("@/lib/navigation", () => ({
  navigate: (...args: unknown[]) => mockNavigate(...args),
}));

vi.mock("react-helmet-async", () => ({
  Helmet: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

// -- Meal plan queries --
const mockUseGetAllMealPlanCategory = vi.fn();
const mockUseGetAllMealPlanCategoryById = vi.fn();

vi.mock("@/modules/meal-plans/queries/meal.plan.queries", () => ({
  useGetAllMealPlanCategory: () => mockUseGetAllMealPlanCategory(),
  useGetAllMealPlanCategoryById: () => mockUseGetAllMealPlanCategoryById(),
}));

// -- App settings & orders queries --
vi.mock("@/modules/user/queries/app-settings.queries", () => ({
  useGetAppSettings: vi.fn(() => ({
    data: {
      subscriptionSettings: {
        allowNewSubscriptions: true,
        maxActiveSubscriptionsPerWeek: 500,
        subscriptionCutoffTime: "03:00",
      },
    },
  })),
  useGetDeliveryAreas: vi.fn(() => ({ data: [] })),
}));

vi.mock("@/modules/orders/queries/orders.queries", () => ({
  useGetWeeklySubscriptionCounts: vi.fn(() => ({ data: [] })),
}));

// -- Cart store --
const mockSetCart = vi.fn();
const mockRemoveCart = vi.fn();
const mockClearCart = vi.fn();
let mockCartData = [...mockCartItems];

vi.mock("@/modules/meal-plans/stores/use-user-cart", () => ({
  useUserCart: () => ({
    cart: mockCartData,
    setCart: mockSetCart,
    removeCart: (...args: unknown[]) => {
      const [id] = args as [string];
      mockCartData = mockCartData.filter((item) => item.id !== id);
      mockRemoveCart(id);
    },
    clearCart: mockClearCart,
  }),
}));

// -- Plan selection store --
const mockSetMealPlanSelection = vi.fn();
const mockSetSelectedCartItemIds = vi.fn();

vi.mock("@/modules/meal-plans/stores/plan-selection.store", () => ({
  useCheckoutSelectionStore: (
    selector: (s: Record<string, unknown>) => unknown,
  ) =>
    selector({
      setMealPlanSelection: mockSetMealPlanSelection,
      setSelectedCartItemIds: mockSetSelectedCartItemIds,
      currentMealPlanSelection: null,
      selectedCartItemIds: [],
      clearSelection: vi.fn(),
    }),
}));

// -- Meal plan hooks --
vi.mock("@/modules/meal-plans/hooks/useCalendarDays", () => ({
  useCalendarDays: () => ({
    nextMondays: ["January 13, 2025", "January 20, 2025", "January 27, 2025"],
    disabledDays: [],
  }),
}));

vi.mock("@/modules/meal-plans/hooks/useMealPlanCutOff", () => ({
  useMealPlanCutOff: () => ({
    isTodayMondayPastCutoff: false,
    isPMDeliveryDisabled: false,
  }),
}));

// -- Route params --
vi.mock("react-router-dom", async () => {
  const actual =
    await vi.importActual<typeof import("react-router-dom")>(
      "react-router-dom",
    );
  return {
    ...actual,
    useParams: () => ({ id: "plan-001" }),
  };
});

// -- UUID --
vi.mock("@/utils/utils", () => ({
  generateUUID: () => "mock-uuid-001",
  formatPeso: (amount: number) => `₱${amount.toLocaleString()}`,
}));

// ── Helpers ────────────────────────────────────────────────────────

function setup(component: React.ReactNode) {
  const user = userEvent.setup();
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const utils = render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{component}</BrowserRouter>
    </QueryClientProvider>,
  );

  return { user, ...utils };
}

// ════════════════════════════════════════════════════════════════════
// 1. BROWSING MEAL PLANS
// ════════════════════════════════════════════════════════════════════

describe("Browsing Meal Plans — Customer can browse available meal plans", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseGetAllMealPlanCategory.mockReturnValue({
      data: mockMealPlans,
      isLoading: false,
      isError: false,
    });
  });

  it("displays the Meal Plans heading", () => {
    setup(<MealPlansPage />);

    expect(screen.getByText("Meal Plans")).toBeInTheDocument();
  });

  it("displays the subtitle describing available plans", () => {
    setup(<MealPlansPage />);

    expect(
      screen.getByText(/select the plan that fits your lifestyle/i),
    ).toBeInTheDocument();
  });

  it("shows only active meal plans (filters out inactive)", () => {
    setup(<MealPlansPage />);

    expect(screen.getByText("Balanced Diet Plan")).toBeInTheDocument();
    expect(screen.getByText("High Protein Plan")).toBeInTheDocument();
    expect(screen.queryByText("Inactive Plan")).not.toBeInTheDocument();
  });

  it("shows a loading skeleton while fetching data", () => {
    mockUseGetAllMealPlanCategory.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    });

    setup(<MealPlansPage />);

    expect(screen.getByText("Meal Plans")).toBeInTheDocument();
    expect(screen.queryByText("Balanced Diet Plan")).not.toBeInTheDocument();
  });

  it("shows an error message when data fails to load", () => {
    mockUseGetAllMealPlanCategory.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    });

    setup(<MealPlansPage />);

    expect(screen.getByText(/failed to load meal plans/i)).toBeInTheDocument();
  });

  it("shows empty state when there are no active plans", () => {
    mockUseGetAllMealPlanCategory.mockReturnValue({
      data: [mockMealPlans[2]], // only inactive plan
      isLoading: false,
      isError: false,
    });

    setup(<MealPlansPage />);

    expect(screen.getByText("No Meal Plans Available")).toBeInTheDocument();
  });
});

// ════════════════════════════════════════════════════════════════════
// 2. MEAL PLAN DETAILS
// ════════════════════════════════════════════════════════════════════

describe("Meal Plan Details — Customer can view plan details and configure order", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseGetAllMealPlanCategoryById.mockReturnValue({
      data: mockMealPlans[0], // Balanced Diet Plan
    });
  });

  it("displays the meal plan name", () => {
    setup(<MealPlanDetailsPage />);

    expect(screen.getByText("Balanced Diet Plan")).toBeInTheDocument();
  });

  it("displays the meal plan description", () => {
    setup(<MealPlanDetailsPage />);

    expect(
      screen.getByText("A balanced plan for daily wellness."),
    ).toBeInTheDocument();
  });

  it("displays the price of the selected option", () => {
    setup(<MealPlanDetailsPage />);

    expect(screen.getByText(/₱\s*2,500/)).toBeInTheDocument();
  });

  it("displays calorie option buttons", () => {
    setup(<MealPlanDetailsPage />);

    const calorieButtons = screen
      .getAllByRole("button")
      .filter((btn) => btn.textContent?.includes("kcal"));
    expect(calorieButtons).toHaveLength(2);
    expect(calorieButtons[0]).toHaveTextContent("1500 kcal");
    expect(calorieButtons[1]).toHaveTextContent("2000 kcal");
  });

  it("displays day bundle buttons", () => {
    setup(<MealPlanDetailsPage />);

    expect(screen.getByText("5 days")).toBeInTheDocument();
    expect(screen.getByText("10 days")).toBeInTheDocument();
  });

  it("displays delivery window options", () => {
    setup(<MealPlanDetailsPage />);

    expect(screen.getByText("Morning Delivery")).toBeInTheDocument();
    expect(screen.getByText("Night Delivery")).toBeInTheDocument();
  });

  it("displays delivery type options", () => {
    setup(<MealPlanDetailsPage />);

    expect(screen.getByText("Local Delivery")).toBeInTheDocument();
    expect(screen.getByText("Store Pickup")).toBeInTheDocument();
  });

  it("displays the label field for meal recipient", () => {
    setup(<MealPlanDetailsPage />);

    expect(screen.getByText(/who is this meal for/i)).toBeInTheDocument();
  });

  it("displays the start date field", () => {
    setup(<MealPlanDetailsPage />);

    expect(screen.getByText(/start date/i)).toBeInTheDocument();
  });

  it("displays Add to Order and Subscribe Now buttons", () => {
    setup(<MealPlanDetailsPage />);

    expect(
      screen.getByRole("button", { name: /add to order/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /subscribe now/i }),
    ).toBeInTheDocument();
  });

  it("shows meals per day and average calories info", () => {
    setup(<MealPlanDetailsPage />);

    expect(screen.getByText(/Meals Per Day:/)).toBeInTheDocument();
    expect(screen.getByText(/Average Calories:/)).toBeInTheDocument();
  });

  it("can switch calorie option and updates price", async () => {
    const { user } = setup(<MealPlanDetailsPage />);

    await user.click(screen.getByText("2000 kcal"));

    await waitFor(() => {
      expect(screen.getByText(/₱\s*3,500/)).toBeInTheDocument();
    });
  });

  it("can switch day bundle and updates price", async () => {
    const { user } = setup(<MealPlanDetailsPage />);

    await user.click(screen.getByText("10 days"));

    await waitFor(() => {
      expect(screen.getByText(/₱\s*4,500/)).toBeInTheDocument();
    });
  });

  it("displays back arrow link to meal plans page", () => {
    setup(<MealPlanDetailsPage />);

    const backLink = screen.getByRole("link");
    expect(backLink).toHaveAttribute("href", "/meal-plans");
  });
});

// ════════════════════════════════════════════════════════════════════
// 3. CART SYSTEM
// ════════════════════════════════════════════════════════════════════

describe("Cart System — Customer can manage items in their cart", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCartData = [...mockCartItems];
  });

  it("displays the Your Cart heading", () => {
    setup(<YourCartPage />);

    expect(screen.getByText("Your Cart")).toBeInTheDocument();
  });

  it("displays all cart items with their names", () => {
    setup(<YourCartPage />);

    expect(screen.getByText("Balanced Diet Plan")).toBeInTheDocument();
    expect(screen.getByText("High Protein Plan")).toBeInTheDocument();
  });

  it("displays calorie info for each cart item", () => {
    setup(<YourCartPage />);

    expect(screen.getByText("1500 calories")).toBeInTheDocument();
    expect(screen.getByText("1800 calories")).toBeInTheDocument();
  });

  it("displays day info for each cart item", () => {
    setup(<YourCartPage />);

    expect(screen.getByText("5 days")).toBeInTheDocument();
    expect(screen.getByText("10 days")).toBeInTheDocument();
  });

  it("displays prices for each cart item", () => {
    setup(<YourCartPage />);

    expect(screen.getByText("₱2,500")).toBeInTheDocument();
    expect(screen.getByText("₱5,500")).toBeInTheDocument();
  });

  it("displays the Continue to Subscription button", () => {
    setup(<YourCartPage />);

    expect(screen.getByTestId("continue-sub-btn")).toBeInTheDocument();
    expect(screen.getByTestId("continue-sub-btn")).toHaveTextContent(
      /continue to subscription/i,
    );
  });

  it("Continue button is disabled when no item is selected", () => {
    setup(<YourCartPage />);

    expect(screen.getByTestId("continue-sub-btn")).toBeDisabled();
  });

  it("shows helper text about selecting one plan", () => {
    setup(<YourCartPage />);

    expect(
      screen.getByText(/select one meal plan to start your subscription/i),
    ).toBeInTheDocument();
  });

  it("shows empty state when cart has no items", () => {
    mockCartData = [];
    setup(<YourCartPage />);

    expect(screen.getByText("Cart is Empty")).toBeInTheDocument();
    expect(
      screen.getByText(/browse now and add to order/i),
    ).toBeInTheDocument();
  });

  it("shows Browse Meal Plans button in empty state", () => {
    mockCartData = [];
    setup(<YourCartPage />);

    expect(
      screen.getByRole("button", { name: /browse meal plans/i }),
    ).toBeInTheDocument();
  });

  it("can remove an item from the cart", async () => {
    const { user } = setup(<YourCartPage />);

    const trashButtons = screen.getAllByRole("button").filter((btn) => {
      const svg = btn.querySelector("svg");
      return svg !== null && btn.textContent === "";
    });

    expect(trashButtons.length).toBe(2);

    await user.click(trashButtons[0]);

    await waitFor(() => {
      expect(mockRemoveCart).toHaveBeenCalledWith("cart-item-001");
    });
  });

  it("displays item images", () => {
    setup(<YourCartPage />);

    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThanOrEqual(2);
  });
});
