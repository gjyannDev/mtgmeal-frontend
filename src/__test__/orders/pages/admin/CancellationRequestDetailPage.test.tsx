import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import CancellationRequestDetailPage from "@/modules/orders/pages/admin/CancellationRequestDetailPage";

import * as ordersQueries from "@/modules/orders/queries/orders.queries";

vi.mock("@/modules/orders/queries/orders.queries");
vi.mock("@/hooks/use-mutation-callbacks", () => ({
  useMutationCallbacks: () => ({
    buildCallbacks: () => ({}),
  }),
}));

const mockRequest = {
  _id: "req1",
  status: "pending",
  reason: "Change of plans",
  reasonDetails: "Going abroad",
  createdAt: "2025-01-01T10:00:00Z",
  processedAt: null,

  totalDays: 20,
  daysUsed: 5,
  daysRemaining: 15,

  totalAmount: 20000,
  refundAmount: 15000,

  refundId: "rf_123",
  paymentIntentId: "pi_123",

  subscriptionId: {
    mealPlanName: "Keto Plan",
    startDate: "2025-01-01",
    endDate: "2025-01-20",
    daysOccurences: 20,
  },

  userId: {
    email: "user@test.com",
  },

  processedBy: null,
  adminNotes: "",
};

function renderPage() {
  const qc = new QueryClient();

  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/admin/cancel/req1"]}>
        <Routes>
          <Route
            path="/admin/cancel/:requestId"
            element={<CancellationRequestDetailPage />}
          />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("CancellationRequestDetailPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows skeleton while loading", () => {
    vi.spyOn(ordersQueries, "useGetCancellationRequestById").mockReturnValue({
      data: null,
      isLoading: true,
    } as any);

    vi.spyOn(ordersQueries, "useProcessCancellationRequest").mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as any);

    renderPage();

    expect(
      document.querySelectorAll('[data-slot="skeleton"]').length
    ).toBeGreaterThan(0);
  });

  it("shows not found state", () => {
    vi.spyOn(ordersQueries, "useGetCancellationRequestById").mockReturnValue({
      data: null,
      isLoading: false,
    } as any);

    vi.spyOn(ordersQueries, "useProcessCancellationRequest").mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as any);

    renderPage();

    expect(
      screen.getByText(/Cancellation request not found/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Back to Orders/i)).toBeInTheDocument();
  });

  it("renders page header and cards", () => {
    vi.spyOn(ordersQueries, "useGetCancellationRequestById").mockReturnValue({
      data: mockRequest,
      isLoading: false,
    } as any);

    vi.spyOn(ordersQueries, "useProcessCancellationRequest").mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as any);

    renderPage();

    expect(
      screen.getByRole("heading", {
        name: "Cancellation Request Details",
      })
    ).toBeInTheDocument();

    expect(screen.getByText("Request Information")).toBeInTheDocument();
    expect(screen.getByText("Refund Calculation")).toBeInTheDocument();
    expect(screen.getByText("Subscription Details")).toBeInTheDocument();
  });

  it("renders request info values", () => {
  vi.spyOn(ordersQueries, "useGetCancellationRequestById").mockReturnValue({
    data: mockRequest,
    isLoading: false,
  } as any);

  vi.spyOn(ordersQueries, "useProcessCancellationRequest").mockReturnValue({
    mutate: vi.fn(),
    isPending: false,
  } as any);

  renderPage();

  expect(screen.getByText("Keto Plan")).toBeInTheDocument();
  expect(screen.getByText("user@test.com")).toBeInTheDocument();

  const hasText = (text: string) =>
    Array.from(document.querySelectorAll("*")).some(
      (el) => el.textContent?.includes(text)
    );

  expect(hasText("Change of plans")).toBe(true);
  expect(hasText("Going abroad")).toBe(true);
});


  it("renders refund calculation values", () => {
    vi.spyOn(ordersQueries, "useGetCancellationRequestById").mockReturnValue({
      data: mockRequest,
      isLoading: false,
    } as any);

    vi.spyOn(ordersQueries, "useProcessCancellationRequest").mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as any);

    renderPage();

    expect(screen.getAllByText("20 days")[0]).toBeInTheDocument();
    expect(screen.getAllByText("5 days")[0]).toBeInTheDocument();
    expect(screen.getAllByText("15 days")[0]).toBeInTheDocument();

    expect(screen.getByText(/Refund Amount/i)).toBeInTheDocument();
  });

  it("shows approve and reject buttons when status is pending", () => {
    vi.spyOn(ordersQueries, "useGetCancellationRequestById").mockReturnValue({
      data: mockRequest,
      isLoading: false,
    } as any);

    vi.spyOn(ordersQueries, "useProcessCancellationRequest").mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as any);

    renderPage();

    expect(screen.getByRole("button", { name: /Approve/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Reject/i })).toBeInTheDocument();
  });

  it("opens approve dialog when approve button clicked", () => {
    vi.spyOn(ordersQueries, "useGetCancellationRequestById").mockReturnValue({
      data: mockRequest,
      isLoading: false,
    } as any);

    vi.spyOn(ordersQueries, "useProcessCancellationRequest").mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as any);

    renderPage();

    fireEvent.click(screen.getByRole("button", { name: /Approve/i }));

    expect(
      screen.getByText(/Approve Cancellation Request/i)
    ).toBeInTheDocument();
  });

  it("opens reject dialog when reject button clicked", () => {
    vi.spyOn(ordersQueries, "useGetCancellationRequestById").mockReturnValue({
      data: mockRequest,
      isLoading: false,
    } as any);

    vi.spyOn(ordersQueries, "useProcessCancellationRequest").mockReturnValue({
      mutate: vi.fn(),
      isPending: false,
    } as any);

    renderPage();

    fireEvent.click(screen.getByRole("button", { name: /Reject/i }));

    expect(
      screen.getByText(/Reject Cancellation Request/i)
    ).toBeInTheDocument();
  });
});
