import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// ── Pages under test ───────────────────────────────────────────────
import CheckoutPage from "@/modules/payment/pages/CheckoutPage";
import SuccessPaymentPage from "@/modules/payment/pages/SuccessPaymentPage";
import CancelPaymentPage from "@/modules/payment/pages/CancelPaymentPage";

// ── Utility under test ─────────────────────────────────────────────
import { transformCheckoutSessionData } from "@/modules/payment/utils/payment.utils";

// ── Mock data ──────────────────────────────────────────────────────

const mockMealPlanSelection = [
  {
    mealPlanId: "plan-001",
    mealPlanName: "Balanced Diet Plan",
    optionLabel: "Standard",
    days: 5,
    deliveryWindow: "AM" as const,
    deliveryType: "local_delivery" as const,
    label: "me",
    startDate: "January 13, 2025",
    unitPrice: 2500,
    mealsPerDay: 3,
    calories: 1500,
    imageUrl: "https://example.com/balanced.jpg",
    quantity: 1,
  },
];

const mockDefaultAddress = {
  _id: "addr-001",
  fullName: "Juan Dela Cruz",
  line1: "123 Main St",
  line2: "Unit 4B",
  city: "Taguig City",
  state: "Metro Manila",
  postalCode: "1630",
  country: "Philippines",
  phone: "09171234567",
  isDefault: true,
  email: "juan@example.com",
  coordinates: { latitude: 14.5176, longitude: 121.0509 },
  createdAt: "2025-01-01T00:00:00.000Z",
  updatedAt: "2025-01-01T00:00:00.000Z",
};

const mockAddresses = [
  mockDefaultAddress,
  {
    _id: "addr-002",
    fullName: "Maria Santos",
    line1: "456 Second Ave",
    line2: "",
    city: "Makati City",
    state: "Metro Manila",
    postalCode: "1200",
    country: "Philippines",
    phone: "09181234567",
    isDefault: false,
    email: "maria@example.com",
    coordinates: null,
    createdAt: "2025-01-02T00:00:00.000Z",
    updatedAt: "2025-01-02T00:00:00.000Z",
  },
];

const mockDeliveryAreas = [
  { _id: "area-001", areaName: "Taguig", deliveryFee: 50 },
  { _id: "area-002", areaName: "Makati", deliveryFee: 75 },
  { _id: "area-003", areaName: "BGC", deliveryFee: 40 },
];

// ── Mocks ──────────────────────────────────────────────────────────

// -- Navigation --
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual =
    await vi.importActual<typeof import("react-router-dom")>(
      "react-router-dom",
    );
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// -- Toast --
vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

// -- Helmet --
vi.mock("react-helmet-async", () => ({
  Helmet: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// -- SVG assets --
vi.mock("@/assets/images/success-img.svg", () => ({
  default: "success-img.svg",
}));
vi.mock("@/assets/images/cancel-img.svg", () => ({
  default: "cancel-img.svg",
}));

// -- Checkout selection store --
let mockCurrentMealPlanSelection = [...mockMealPlanSelection];
let mockSelectedCartItemIds: string[] = ["cart-item-001"];
const mockClearSelection = vi.fn();
const mockSetMealPlanSelection = vi.fn();
const mockSetSelectedCartItemIds = vi.fn();

vi.mock("@/modules/meal-plans/stores/plan-selection.store", () => ({
  useCheckoutSelectionStore: (
    selector: (s: Record<string, unknown>) => unknown,
  ) =>
    selector({
      currentMealPlanSelection: mockCurrentMealPlanSelection,
      selectedCartItemIds: mockSelectedCartItemIds,
      setMealPlanSelection: mockSetMealPlanSelection,
      setSelectedCartItemIds: mockSetSelectedCartItemIds,
      clearSelection: mockClearSelection,
    }),
}));

// -- Cart store --
const mockRemoveCart = vi.fn();
const mockClearCart = vi.fn();

vi.mock("@/modules/meal-plans/stores/use-user-cart", () => ({
  useUserCart: () => ({
    cart: [],
    setCart: vi.fn(),
    removeCart: mockRemoveCart,
    clearCart: mockClearCart,
  }),
}));

// -- Address queries --
const mockUseGetAllAddress = vi.fn();
const mockUseGetAllDeliveryArea = vi.fn();
const mockUseGetDefaultAddress = vi.fn();

vi.mock("@/modules/user/queries/address.queries", async () => {
  const actual = await vi.importActual<
    typeof import("@/modules/user/queries/address.queries")
  >("@/modules/user/queries/address.queries");
  return {
    ...actual,
    useGetAllAddress: () => mockUseGetAllAddress(),
    useGetAllDeliveryArea: () => mockUseGetAllDeliveryArea(),
    useGetDefaultAddress: () => mockUseGetDefaultAddress(),
  };
});

// -- Auth user store --
vi.mock("@/modules/user/stores/user.stores", () => ({
  useAuthUserStore: () => ({
    user: { _id: "user-001", name: "Juan Dela Cruz" },
  }),
}));

// -- App settings --
const mockUseGetAppSettings = vi.fn();
vi.mock("@/modules/user/queries/app-settings.queries", () => ({
  useGetAppSettings: () => mockUseGetAppSettings(),
}));

// -- Checkout session mutation --
const mockCreateCheckoutSession = vi.fn();
const mockIsPending = { value: false };

vi.mock("@/modules/payment/hooks/payment.hooks", () => ({
  useCreateCheckoutSession: () => ({
    mutate: mockCreateCheckoutSession,
    isPending: mockIsPending.value,
  }),
}));

// -- Utils --
vi.mock("@/utils/utils", () => ({
  generateUUID: () => "mock-uuid-001",
  formatPeso: (amount: number) => `₱${amount.toLocaleString()}`,
  formatDeliveryType: (type?: string) => {
    switch (type) {
      case "local_delivery":
        return "Local Delivery";
      case "store_pickup":
        return "Store Pickup";
      default:
        return undefined;
    }
  },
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

function setupWithMemoryRouter(
  component: React.ReactNode,
  initialEntries: string[] = ["/"],
) {
  const user = userEvent.setup();
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const utils = render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={initialEntries}>{component}</MemoryRouter>
    </QueryClientProvider>,
  );

  return { user, ...utils };
}

// ════════════════════════════════════════════════════════════════════
// 1. CHECKOUT PAGE — ORDER SUMMARY
// ════════════════════════════════════════════════════════════════════

describe("Checkout Page — Order Summary displays selected meal plan details", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCurrentMealPlanSelection = [...mockMealPlanSelection];
    mockSelectedCartItemIds = ["cart-item-001"];
    mockUseGetAllAddress.mockReturnValue({
      data: mockAddresses,
      isLoading: false,
      isError: false,
    });
    mockUseGetAllDeliveryArea.mockReturnValue({
      data: mockDeliveryAreas,
    });
    mockUseGetDefaultAddress.mockReturnValue({
      data: mockDefaultAddress,
    });
    mockUseGetAppSettings.mockReturnValue({
      data: {
        subscriptionSettings: {
          allowNewSubscriptions: true,
          maxActiveSubscriptionsPerWeek: 500,
          subscriptionCutoffTime: "03:00",
        },
      },
    });
  });

  it("displays the 'Your Order' heading", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("Your Order")).toBeInTheDocument();
  });

  it("displays the selected meal plan name", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("Balanced Diet Plan")).toBeInTheDocument();
  });

  it("displays calorie, days, and delivery window info", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText(/1500.*5 days.*AM/)).toBeInTheDocument();
  });

  it("displays delivery type for the meal plan", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("Local Delivery")).toBeInTheDocument();
  });

  it("displays the start date", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("January 13, 2025")).toBeInTheDocument();
  });

  it("displays the unit price", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("₱2500")).toBeInTheDocument();
  });

  it("displays subtotal, shipping, and total labels", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("Subtotal")).toBeInTheDocument();
    expect(screen.getByText("Shipping")).toBeInTheDocument();
    expect(screen.getByText("Total")).toBeInTheDocument();
  });

  it("displays the Continue to Payment button", () => {
    setup(<CheckoutPage />);

    expect(
      screen.getByTestId("checkout-continue-payment-btn"),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId("checkout-continue-payment-btn"),
    ).toHaveTextContent(/continue to payment/i);
  });
});

// ════════════════════════════════════════════════════════════════════
// 2. CHECKOUT PAGE — BILLING INFORMATION
// ════════════════════════════════════════════════════════════════════

describe("Checkout Page — Billing Information shows address and delivery area", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCurrentMealPlanSelection = [...mockMealPlanSelection];
    mockUseGetAllAddress.mockReturnValue({
      data: mockAddresses,
      isLoading: false,
      isError: false,
    });
    mockUseGetAllDeliveryArea.mockReturnValue({
      data: mockDeliveryAreas,
    });
    mockUseGetDefaultAddress.mockReturnValue({
      data: mockDefaultAddress,
    });
    mockUseGetAppSettings.mockReturnValue({
      data: {
        subscriptionSettings: {
          allowNewSubscriptions: true,
        },
      },
    });
  });

  it("displays the Billing Information heading", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("Billing Information")).toBeInTheDocument();
  });

  it("displays the Delivery Area heading", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("Delivery Area")).toBeInTheDocument();
  });

  it("displays delivery area options with fees", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("Taguig")).toBeInTheDocument();
    expect(screen.getByText("₱50")).toBeInTheDocument();
    expect(screen.getByText("Makati")).toBeInTheDocument();
    expect(screen.getByText("₱75")).toBeInTheDocument();
    expect(screen.getByText("BGC")).toBeInTheDocument();
    expect(screen.getByText("₱40")).toBeInTheDocument();
  });

  it("displays the Special Instructions heading", () => {
    setup(<CheckoutPage />);

    expect(screen.getByText("Special Instructions")).toBeInTheDocument();
  });

  it("displays the 'Add new address' button", () => {
    setup(<CheckoutPage />);

    expect(
      screen.getByRole("button", { name: /add new address/i }),
    ).toBeInTheDocument();
  });

  it("shows loading state when addresses are loading", () => {
    mockUseGetAllAddress.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    });

    setup(<CheckoutPage />);

    expect(screen.getByText(/loading addresses/i)).toBeInTheDocument();
  });

  it("shows error message when addresses fail to load", () => {
    mockUseGetAllAddress.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    });

    setup(<CheckoutPage />);

    expect(screen.getByText(/failed to load addresses/i)).toBeInTheDocument();
  });

  it("shows empty state when no addresses exist", () => {
    mockUseGetAllAddress.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
    });

    setup(<CheckoutPage />);

    expect(screen.getByText(/no addresses yet/i)).toBeInTheDocument();
  });
});

// ════════════════════════════════════════════════════════════════════
// 3. CHECKOUT PAGE — PAYMENT FLOW
// ════════════════════════════════════════════════════════════════════

describe("Checkout Page — Payment flow and validation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCurrentMealPlanSelection = [...mockMealPlanSelection];
    mockIsPending.value = false;
    mockUseGetAllAddress.mockReturnValue({
      data: mockAddresses,
      isLoading: false,
      isError: false,
    });
    mockUseGetAllDeliveryArea.mockReturnValue({
      data: mockDeliveryAreas,
    });
    mockUseGetDefaultAddress.mockReturnValue({
      data: mockDefaultAddress,
    });
    mockUseGetAppSettings.mockReturnValue({
      data: {
        subscriptionSettings: {
          allowNewSubscriptions: true,
        },
      },
    });
  });

  it("opens confirmation dialog when clicking Continue to Payment", async () => {
    const { user } = setup(<CheckoutPage />);

    await user.click(screen.getByTestId("checkout-continue-payment-btn"));

    await waitFor(() => {
      expect(screen.getByText("Proceed to Payment?")).toBeInTheDocument();
    });
  });

  it("confirmation dialog shows the correct description", async () => {
    const { user } = setup(<CheckoutPage />);

    await user.click(screen.getByTestId("checkout-continue-payment-btn"));

    await waitFor(() => {
      expect(
        screen.getByText(
          /after confirming you will be redirected to the payment process/i,
        ),
      ).toBeInTheDocument();
    });
  });

  it("calls createCheckoutSession when confirming payment", async () => {
    const { user } = setup(<CheckoutPage />);

    await user.click(screen.getByTestId("checkout-continue-payment-btn"));

    await waitFor(() => {
      expect(screen.getByText("Proceed to Payment?")).toBeInTheDocument();
    });

    const proceedBtn = screen.getByRole("button", { name: /proceed/i });
    await user.click(proceedBtn);

    await waitFor(() => {
      expect(mockCreateCheckoutSession).toHaveBeenCalledTimes(1);
    });
  });

  it("disables Continue to Payment when subscriptions are not allowed", () => {
    mockUseGetAppSettings.mockReturnValue({
      data: {
        subscriptionSettings: {
          allowNewSubscriptions: false,
        },
      },
    });

    setup(<CheckoutPage />);

    expect(screen.getByTestId("checkout-continue-payment-btn")).toBeDisabled();
    expect(
      screen.getByText(/new subscriptions are currently not available/i),
    ).toBeInTheDocument();
  });

  it("can type special instructions / customer notes", async () => {
    const { user } = setup(<CheckoutPage />);

    const textarea = screen.getByPlaceholderText(/allergic to shrimp/i);
    await user.type(textarea, "No peanuts please");

    expect(textarea).toHaveValue("No peanuts please");
  });
});

// ════════════════════════════════════════════════════════════════════
// 4. CHECKOUT PAGE — EMPTY / EDGE STATES
// ════════════════════════════════════════════════════════════════════

describe("Checkout Page — Edge cases and empty states", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseGetAllAddress.mockReturnValue({
      data: mockAddresses,
      isLoading: false,
      isError: false,
    });
    mockUseGetAllDeliveryArea.mockReturnValue({
      data: mockDeliveryAreas,
    });
    mockUseGetDefaultAddress.mockReturnValue({
      data: mockDefaultAddress,
    });
    mockUseGetAppSettings.mockReturnValue({
      data: {
        subscriptionSettings: {
          allowNewSubscriptions: true,
        },
      },
    });
  });

  it("handles empty meal plan selection gracefully", () => {
    mockCurrentMealPlanSelection = [];
    setup(<CheckoutPage />);

    expect(screen.getByText("Your Order")).toBeInTheDocument();
    expect(screen.getByText("Total")).toBeInTheDocument();
  });

  it("shows free shipping when all items are store pickup", () => {
    mockCurrentMealPlanSelection = [
      {
        ...mockMealPlanSelection[0],
        deliveryType: "store_pickup" as const,
      } as unknown as (typeof mockMealPlanSelection)[0],
    ];

    setup(<CheckoutPage />);

    expect(screen.getByText("Free")).toBeInTheDocument();
  });
});

// ════════════════════════════════════════════════════════════════════
// 5. PAYMENT UTILITY — transformCheckoutSessionData
// ════════════════════════════════════════════════════════════════════

describe("transformCheckoutSessionData — Transforms checkout params to API payload", () => {
  const baseParams = {
    mealPlanValue: mockMealPlanSelection,
    defaultAddressValue: mockDefaultAddress,
    totalDeliveryFee: 250,
    userId: "user-001",
    selectedDeliveryAreaInfo: { deliveryFee: 50, areaName: "Taguig" },
    customerNotes: "No spicy food",
  };

  it("creates line items from meal plan selections", () => {
    const result = transformCheckoutSessionData(baseParams);

    expect(result.lineItems).toHaveLength(2); // 1 meal + 1 delivery fee
    expect(result.lineItems[0]).toEqual({
      name: "Balanced Diet Plan",
      description: "1500 cal / 5 days / AM",
      amount: 250000, // 2500 * 100 (centavos)
      currency: "PHP",
      quantity: 1,
    });
  });

  it("adds delivery fee as a separate line item", () => {
    const result = transformCheckoutSessionData(baseParams);

    const deliveryItem = result.lineItems[result.lineItems.length - 1];
    expect(deliveryItem).toEqual({
      name: "Delivery Fee",
      description: "Shipping cost",
      amount: 25000, // 250 * 100
      currency: "PHP",
      quantity: 1,
    });
  });

  it("includes billing address data", () => {
    const result = transformCheckoutSessionData(baseParams);

    expect(result.billing).toEqual({
      address: {
        city: "Taguig City",
        country: "Philippines",
        line1: "123 Main St",
        line2: "Unit 4B",
        postal_code: "1630",
        state: "Metro Manila",
      },
      email: "juan@example.com",
      name: "Juan Dela Cruz",
      phone: "09171234567",
    });
  });

  it("includes metadata with meal plan details", () => {
    const result = transformCheckoutSessionData(baseParams);

    expect(result.metaData.mealPlanId).toBe("plan-001");
    expect(result.metaData.mealPlanName).toBe("Balanced Diet Plan");
    expect(result.metaData.unitPrice).toBe(2500);
    expect(result.metaData.calories).toBe(1500);
    expect(result.metaData.days).toBe(5);
    expect(result.metaData.deliveryWindow).toBe("AM");
    expect(result.metaData.deliveryType).toBe("local_delivery");
    expect(result.metaData.label).toBe("me");
    expect(result.metaData.userId).toBe("user-001");
    expect(result.metaData.addressId).toBe("addr-001");
  });

  it("includes delivery area and customer notes in metadata", () => {
    const result = transformCheckoutSessionData(baseParams);

    expect(result.metaData.deliveryArea).toBe("Taguig");
    expect(result.metaData.customerNotes).toBe("No spicy food");
  });

  it("includes coordinates when available", () => {
    const result = transformCheckoutSessionData(baseParams);

    expect(result.metaData.coordinates).toEqual({
      latitude: 14.5176,
      longitude: 121.0509,
    });
  });

  it("handles empty customer notes", () => {
    const result = transformCheckoutSessionData({
      ...baseParams,
      customerNotes: "",
    });

    expect(result.metaData.customerNotes).toBe("");
  });

  it("converts startDate to ISO format", () => {
    const result = transformCheckoutSessionData(baseParams);

    // "January 13, 2025" → "2025-01-13"
    expect(result.metaData.startDate).toBe("2025-01-13");
  });

  it("converts amount to centavos (× 100)", () => {
    const result = transformCheckoutSessionData(baseParams);

    // unitPrice 2500 → 250000 centavos
    expect(result.lineItems[0].amount).toBe(250000);
    // delivery 250 → 25000 centavos
    expect(result.lineItems[1].amount).toBe(25000);
  });
});

// ════════════════════════════════════════════════════════════════════
// 6. SUCCESS PAYMENT PAGE
// ════════════════════════════════════════════════════════════════════

describe("Success Payment Page — Shows confirmation after successful payment", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSelectedCartItemIds = ["cart-item-001"];
  });

  it("displays the success image", () => {
    setupWithMemoryRouter(<SuccessPaymentPage />);

    const image = screen.getByAltText(/payment successfull illustration/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "success-img.svg");
  });

  it("displays the 'Payment Success' heading", () => {
    setupWithMemoryRouter(<SuccessPaymentPage />);

    expect(
      screen.getByRole("heading", { name: /payment success/i }),
    ).toBeInTheDocument();
  });

  it("displays the subscription confirmation message", () => {
    setupWithMemoryRouter(<SuccessPaymentPage />);

    expect(
      screen.getByText(/you have successfully subscribed/i),
    ).toBeInTheDocument();
  });

  it("shows a Return Home link pointing to '/'", () => {
    setupWithMemoryRouter(<SuccessPaymentPage />);

    const link = screen.getByRole("link", { name: /return home/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/");
  });

  it("clears selected cart items on mount", async () => {
    setupWithMemoryRouter(<SuccessPaymentPage />);

    await waitFor(() => {
      expect(mockRemoveCart).toHaveBeenCalledWith("cart-item-001");
      expect(mockClearSelection).toHaveBeenCalled();
    });
  });
});

// ════════════════════════════════════════════════════════════════════
// 7. CANCEL PAYMENT PAGE
// ════════════════════════════════════════════════════════════════════

describe("Cancel Payment Page — Shows confirmation after payment cancellation", () => {
  it("displays the cancellation image", () => {
    setupWithMemoryRouter(<CancelPaymentPage />);

    const image = screen.getByAltText(/payment cancellation illustration/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "cancel-img.svg");
  });

  it("displays the 'Payment Cancelled' heading", () => {
    setupWithMemoryRouter(<CancelPaymentPage />);

    expect(
      screen.getByRole("heading", { name: /payment cancelled/i }),
    ).toBeInTheDocument();
  });

  it("displays the cancellation message", () => {
    setupWithMemoryRouter(<CancelPaymentPage />);

    expect(
      screen.getByText(/your payment has been cancelled/i),
    ).toBeInTheDocument();
  });

  it("shows a Return Home link pointing to '/'", () => {
    setupWithMemoryRouter(<CancelPaymentPage />);

    const link = screen.getByRole("link", { name: /return home/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/");
  });
});
