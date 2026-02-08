import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import OrderSubcriptionDetailsPage from "@/modules/orders/pages/customer/OrderSubcriptionDetailsPage";

vi.mock("@/modules/orders/types/orders.types", () => ({
  OrderStatusEnum: {
    scheduled: "scheduled",
    delivered: "delivered",
    cancelled: "cancelled",
  },
}));

vi.mock("react-router-dom", async () => {
  const actual: any = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useParams: () => ({ id: "sub1" }),
    useNavigate: () => vi.fn(),
  };
});

vi.mock("@/modules/orders/stores/orders.store", () => ({
  useSubscriptionStore: () => ({
    subscription: {
      _id: "sub1",
      mealPlanName: "Keto Plan",
      subscriptionStatus: "active",
      deliveryType: "daily",
      deliveryWindow: "8am–10am",
      daysOccurences: 5,
      saleTransactionId: {
        amount: 5000,
        metadata: {
          label: "self",
          address: {
            line1: "123 St",
            city: "Pasig",
            state: "Metro Manila",
            postalCode: "1600",
            country: "PH",
          },
        },
      },
    },
  }),
}));

vi.mock("@/modules/orders/queries/orders.queries", () => ({
  useGetOrderSubscription: () => ({
    data: [{ id: 1 }],
  }),
}));

vi.mock("@/modules/orders/utils/orders.utils", () => ({
  transformOrdersSubscriptionData: () => [
    { day: 1, date: "Jan 1", status: "scheduled" },
    { day: 2, date: "Jan 2", status: "delivered" },
  ],
}));

vi.mock("@/utils/utils", () => ({
  capitalizeFirstLetter: (v: string) =>
    v.charAt(0).toUpperCase() + v.slice(1),
  formatAddress: () => "123 St, Pasig",
  formatDeliveryType: () => "Daily Delivery",
}));


vi.mock(
  "@/modules/orders/components/dialog/CancelSubscriptionDialog",
  () => ({
    CancelSubscriptionDialog: () => (
      <button>Cancel Subscription</button>
    ),
  })
);

vi.mock("@/my-components/empty/EmptyStateSmallPage", () => ({
  EmptyStateSmallPage: ({ title }: any) => <div>{title}</div>,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <OrderSubcriptionDetailsPage />
    </MemoryRouter>
  );
}

describe("OrderSubcriptionDetailsPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders page header and meal plan name", () => {
    renderPage();

    expect(screen.getAllByText("Keto Plan")[0]).toBeInTheDocument();
    expect(
      screen.getByText("Subscription Details")
    ).toBeInTheDocument();
  });

  it("renders plan card details", () => {
    renderPage();

    expect(screen.getByText("Meal Plan")).toBeInTheDocument();
    expect(screen.getByText(/active/i)).toBeInTheDocument();
  });

  it("renders delivery info section", () => {
    renderPage();

    expect(screen.getByText("Delivery Type")).toBeInTheDocument();
    expect(screen.getByText("Daily Delivery")).toBeInTheDocument();

    expect(screen.getByText("Delivery Window")).toBeInTheDocument();
    expect(screen.getByText("8am–10am")).toBeInTheDocument();
  });

  it("renders address and label info", () => {
    renderPage();

    expect(screen.getByText("Delivery Address")).toBeInTheDocument();
    expect(screen.getByText("123 St, Pasig")).toBeInTheDocument();

    expect(
      screen.getByText("Who is this meal for?")
    ).toBeInTheDocument();

    expect(screen.getByText("Self")).toBeInTheDocument();
  });

  it("renders cancel subscription button when active", () => {
    renderPage();

    expect(
      screen.getByRole("button", { name: /cancel subscription/i })
    ).toBeInTheDocument();
  });

  it("renders delivery status list", () => {
    renderPage();

    expect(
      screen.getByText(/Delivery Status/i)
    ).toBeInTheDocument();

    expect(screen.getByText(/Day 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Scheduled/i)).toBeInTheDocument();

    expect(screen.getByText(/Day 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Delivered/i)).toBeInTheDocument();
  });

  it("renders show more button when orders exist", () => {
    renderPage();

    expect(
      screen.getByRole("button", { name: /show more/i })
    ).toBeInTheDocument();
  });
});
