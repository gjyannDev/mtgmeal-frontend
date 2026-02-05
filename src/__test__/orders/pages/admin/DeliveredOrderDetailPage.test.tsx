import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import DeliveredOrderDetailPage from "@/modules/orders/pages/admin/DeliveredOrderDetailPage";

import * as ordersQueries from "@/modules/orders/queries/orders.queries";
import * as deliveryQueries from "@/modules/delivery/queries/delivery-board.queries";


vi.mock("@/modules/orders/queries/orders.queries");
vi.mock("@/modules/delivery/queries/delivery-board.queries");


const mockTask = {
  mealPlanName: "Keto Plan",
  taskStatus: "delivered",
  deliveryDate: "2025-01-01",
  deliveryWindow: "AM",
  deliveryArea: "Zone A",
  completedAt: "2025-01-01T10:00:00Z",
  notes: "Leave at gate",
  proofOfDeliveryUrl: "https://example.com/proof.jpg",

  assignedRiderId: "r1",

  userId: {
    email: "customer@test.com",
  },

  addressId: {
    fullName: "Juan Dela Cruz",
    line1: "123 Street",
    line2: "Unit 2",
    city: "Manila",
    state: "NCR",
    postalCode: "1000",
    phone: "09123456789",
  },
};

const mockRider = {
  riderName: "Pedro Rider",
  phoneNumber: "09998887777",
  vehicleType: "Motorcycle",
  vehiclePlateNumber: "ABC123",
};


function renderPage() {
  const queryClient = new QueryClient();

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/admin/orders/task1"]}>
        <Routes>
          <Route
            path="/admin/orders/:taskId"
            element={<DeliveredOrderDetailPage />}
          />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}


describe("DeliveredOrderDetailPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows skeleton while loading", () => {
    vi.spyOn(ordersQueries, "useGetDeliveredOrderById").mockReturnValue({
      data: null,
      isLoading: true,
    } as any);

    vi.spyOn(deliveryQueries, "useGetRiderProfileByUserId").mockReturnValue({
      data: null,
    } as any);

    renderPage();

    expect(
      document.querySelectorAll('[data-slot="skeleton"]').length
    ).toBeGreaterThan(0);
  });

  it("shows not found state when task is missing", () => {
    vi.spyOn(ordersQueries, "useGetDeliveredOrderById").mockReturnValue({
      data: null,
      isLoading: false,
    } as any);

    vi.spyOn(deliveryQueries, "useGetRiderProfileByUserId").mockReturnValue({
      data: null,
    } as any);

    renderPage();

    expect(screen.getByText(/Delivery task not found/i)).toBeInTheDocument();
    expect(screen.getByText(/Back to Orders/i)).toBeInTheDocument();
  });

  it("renders main page headings", () => {
    vi.spyOn(ordersQueries, "useGetDeliveredOrderById").mockReturnValue({
      data: mockTask,
      isLoading: false,
    } as any);

    vi.spyOn(deliveryQueries, "useGetRiderProfileByUserId").mockReturnValue({
      data: mockRider,
    } as any);

    renderPage();

    expect(
      screen.getByRole("heading", { name: "Delivered Order Details" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Delivery Information" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Customer Information" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Proof of Delivery" })
    ).toBeInTheDocument();
  });

  it("renders delivery information values", () => {
    vi.spyOn(ordersQueries, "useGetDeliveredOrderById").mockReturnValue({
      data: mockTask,
      isLoading: false,
    } as any);

    vi.spyOn(deliveryQueries, "useGetRiderProfileByUserId").mockReturnValue({
      data: mockRider,
    } as any);

    renderPage();

    expect(screen.getByText("Keto Plan")).toBeInTheDocument();

    // exact badge text only
    expect(screen.getByText(/^Delivered$/)).toBeInTheDocument();

    expect(screen.getByText("Zone A")).toBeInTheDocument();
    expect(screen.getByText("AM")).toBeInTheDocument();
    expect(screen.getByText("Leave at gate")).toBeInTheDocument();
  });

  it("renders customer and address info", () => {
    vi.spyOn(ordersQueries, "useGetDeliveredOrderById").mockReturnValue({
      data: mockTask,
      isLoading: false,
    } as any);

    vi.spyOn(deliveryQueries, "useGetRiderProfileByUserId").mockReturnValue({
      data: mockRider,
    } as any);

    renderPage();

    expect(screen.getByText("customer@test.com")).toBeInTheDocument();
    expect(screen.getByText("Juan Dela Cruz")).toBeInTheDocument();
    expect(screen.getByText("123 Street")).toBeInTheDocument();
    expect(screen.getByText("Unit 2")).toBeInTheDocument();
    expect(screen.getByText(/Manila, NCR 1000/)).toBeInTheDocument();
    expect(screen.getByText("09123456789")).toBeInTheDocument();
  });

  it("renders rider information", () => {
    vi.spyOn(ordersQueries, "useGetDeliveredOrderById").mockReturnValue({
      data: mockTask,
      isLoading: false,
    } as any);

    vi.spyOn(deliveryQueries, "useGetRiderProfileByUserId").mockReturnValue({
      data: mockRider,
    } as any);

    renderPage();

    expect(screen.getByText("Pedro Rider")).toBeInTheDocument();
    expect(screen.getByText("09998887777")).toBeInTheDocument();
    expect(
      screen.getByText("Motorcycle - ABC123")
    ).toBeInTheDocument();
  });

  it("renders proof of delivery image", () => {
    vi.spyOn(ordersQueries, "useGetDeliveredOrderById").mockReturnValue({
      data: mockTask,
      isLoading: false,
    } as any);

    vi.spyOn(deliveryQueries, "useGetRiderProfileByUserId").mockReturnValue({
      data: mockRider,
    } as any);

    renderPage();

    expect(
      screen.getByAltText(/Proof of Delivery/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Open in new tab/i })
    ).toHaveAttribute("href", mockTask.proofOfDeliveryUrl);
  });
});
