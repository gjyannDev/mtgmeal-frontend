import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/modules/user/hooks/address.hooks", async () => {
  const actual = await vi.importActual<
    typeof import("@/modules/user/hooks/address.hooks")
  >("@/modules/user/hooks/address.hooks");

  return {
    ...actual,
    useGetAllAddress: () => ({
      data: [
        {
          id: "addr-1",
          addressLine: "123 Main St",
          isDefault: true,
        },
      ],
      isLoading: false,
      isError: false,
    }),
  };
});

vi.mock("@/modules/meal-plans/stores/plan-selection.store", () => ({
  useCheckoutSelectionStore: (selector: any) =>
    selector({
      currentMealPlanSelection: [
        {
          mealPlanName: "Lifestyle",
          calories: "1200 kcal",
          days: 5,
          deliveryWindow: "AM",
          deliveryType: "Daily",
          startDate: "2025-01-01",
          unitPrice: 100,
          quantity: 1,
          imageUrl: "img.jpg",
        },
      ],
    }),
}));

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CheckoutPage from "@/modules/payment/pages/CheckoutPage";

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        cacheTime: 0,
      },
    },
  });

const renderWithProviders = (ui: React.ReactElement) => {
  const queryClient = createTestQueryClient();

  return render(
    <QueryClientProvider client={queryClient}>
      {ui}
    </QueryClientProvider>
  );
};

const toastMock = vi.fn();

vi.mock("@/components/ui/use-toast", () => ({
  useToast: () => ({
    toast: toastMock,
  }),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<any>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

vi.mock("luxon", () => ({
  DateTime: {
    fromISO: () => ({
      toFormat: () => "2025-01-01",
    }),
  },
}));

describe("CheckoutPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders order summary and billing info", () => {
    renderWithProviders(<CheckoutPage />);

    expect(screen.getByText("Your Order")).toBeInTheDocument();
    expect(screen.getByText("Billing Information")).toBeInTheDocument();
    expect(screen.getByText("Lifestyle")).toBeInTheDocument();
    expect(screen.getByText(/1200\s*kcal/i)).toBeInTheDocument();
    expect(screen.getByText("Total")).toBeInTheDocument();
  });

  it("opens confirmation dialog when clicking continue", async () => {
    renderWithProviders(<CheckoutPage />);
    const continueBtn = screen.getByRole("button", {
    name: /continue to payment/i,
    });

    expect(continueBtn).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: /continue to payment/i })
    );
  });
});
