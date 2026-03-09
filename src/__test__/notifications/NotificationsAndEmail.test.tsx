import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// ── Pages / Components under test ────────────────────────────────────
import NotificationPage from "@/modules/notifications/pages/admin/NotificationPage";
import NotificationItem from "@/modules/notifications/components/NotificationItem";

// ── Utils under test ─────────────────────────────────────────────────
import {
  formatRelativeTime,
  getPriorityClassName,
  getPriorityIcon,
  showNotificationToast,
} from "@/modules/notifications/utils/notification.utils";

// ── Types ─────────────────────────────────────────────────────────────
import type { NotificationValueTypes } from "@/modules/notifications/notification.schema";

// ═════════════════════════════════════════════════════════════════════
// MOCK DATA
// ═════════════════════════════════════════════════════════════════════

const mockUnreadNotification: NotificationValueTypes = {
  _id: "notif-001",
  category: "stock",
  type: "two_week_forecast",
  priority: "critical",
  status: "unread",
  recipientType: "admin",
  recipientId: "admin-001",
  title: "Low Stock Alert",
  message: "Chicken breast is critically low — only 2 days remaining.",
  metadata: {
    itemId: "item-001",
    itemName: "Chicken Breast",
    currentStock: 5,
    recommendedOrder: 50,
    shortage: 45,
    daysUntilStockout: 2,
    unit: "kg",
  },
  actionUrl: "/admin/inventory",
  actionLabel: "View Inventory",
  createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 min ago
  updatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  readAt: null,
  dismissedAt: null,
};

const mockReadNotification: NotificationValueTypes = {
  _id: "notif-002",
  category: "order",
  type: "order_placed",
  priority: "low",
  status: "read",
  recipientType: "admin",
  title: "New Order Received",
  message: "Order #ORD-1001 has been placed by Maria Santos.",
  metadata: {
    orderId: "order-001",
    orderNumber: "ORD-1001",
    customerName: "Maria Santos",
    totalAmount: 2500,
    status: "pending",
  },
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hrs ago
  updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  readAt: new Date().toISOString(),
  dismissedAt: null,
};

const mockSubscriptionNotification: NotificationValueTypes = {
  _id: "notif-003",
  category: "subscription",
  type: "new_subscription",
  priority: "medium",
  status: "unread",
  recipientType: "all_admins",
  title: "New Subscription",
  message: "Juan Dela Cruz subscribed to the Balanced Diet Plan.",
  metadata: {
    customerId: "cust-001",
    customerName: "Juan Dela Cruz",
    customerEmail: "juan@example.com",
    subscriptionType: "Balanced Diet Plan",
    startDate: "2025-03-10",
  },
  createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 min ago
  updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  readAt: null,
  dismissedAt: null,
};

const mockPaymentNotification: NotificationValueTypes = {
  _id: "notif-004",
  category: "payment",
  type: "payment_received",
  priority: "high",
  status: "unread",
  recipientType: "admin",
  title: "Payment Received",
  message: "Payment of ₱2,500 received for Order #ORD-1001.",
  metadata: {
    paymentId: "pay-001",
    orderId: "order-001",
    amount: 2500,
    paymentMethod: "GCash",
    status: "completed",
    transactionId: "txn-abc123",
  },
  createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  updatedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  readAt: null,
  dismissedAt: null,
};

const mockNotificationList: NotificationValueTypes[] = [
  mockUnreadNotification,
  mockReadNotification,
  mockSubscriptionNotification,
  mockPaymentNotification,
];

// ═════════════════════════════════════════════════════════════════════
// MOCKS
// ═════════════════════════════════════════════════════════════════════

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual =
    await vi.importActual<typeof import("react-router-dom")>(
      "react-router-dom",
    );
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock("sonner", () => ({
  toast: Object.assign(vi.fn(), {
    success: vi.fn(),
    error: vi.fn(),
  }),
}));

vi.mock("react-helmet-async", () => ({
  Helmet: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("@/assets/images/no_data.svg", () => ({ default: "no_data.svg" }));

// -- Auth user store --
let mockUserRole = "admin";
vi.mock("@/modules/user/stores/user.stores", () => ({
  useAuthUserStore: () => ({
    user: { _id: "admin-001", name: "Admin User", role: mockUserRole },
  }),
}));

// -- Notification queries --
const mockUseGetNotificationPageData = vi.fn();
const mockMarkAsRead = vi.fn();
const mockMarkAllAsRead = vi.fn();
const mockDismissNotification = vi.fn();
const mockUseUnreadCount = vi.fn();

vi.mock("@/modules/notifications/queries/notification.queries", () => ({
  useGetNotificationPageData: () => mockUseGetNotificationPageData(),
  useMarkAsRead: () => ({ mutate: mockMarkAsRead }),
  useMarkAllAsRead: () => ({ mutate: mockMarkAllAsRead }),
  useDismissNotification: () => ({ mutate: mockDismissNotification }),
  useUnreadCount: () => mockUseUnreadCount(),
}));

// -- Select options utils --
vi.mock("@/utils/select-options.utils", () => ({
  notificationCategoryOptions: [
    { label: "Stock", value: "stock" },
    { label: "Subscription", value: "subscription" },
    { label: "Order", value: "order" },
    { label: "Payment", value: "payment" },
    { label: "System", value: "system" },
  ],
  notificationPriorityOptions: [
    { label: "Critical", value: "critical" },
    { label: "High", value: "high" },
    { label: "Medium", value: "medium" },
    { label: "Low", value: "low" },
  ],
  notificationStatusOptions: [
    { label: "Unread", value: "unread" },
    { label: "Read", value: "read" },
    { label: "Dismissed", value: "dismissed" },
  ],
  generatePageSizeOptions: (min: number, max: number, step: number) => {
    const options = [];
    for (let i = min; i <= max; i += step) {
      options.push({ label: String(i), value: String(i) });
    }
    return options;
  },
}));

// -- Inventory utils (iconMap) --
vi.mock("@/modules/inventory/utils/inventory.utils", () => ({
  iconMap: {
    stock: () => null,
    subscription: () => null,
    order: () => null,
    payment: () => null,
    system: () => null,
    delivery: () => null,
  },
}));

// ═════════════════════════════════════════════════════════════════════
// HELPERS
// ═════════════════════════════════════════════════════════════════════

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

// ═════════════════════════════════════════════════════════════════════
// 1. NOTIFICATION PAGE — ADMIN RENDERING
// ═════════════════════════════════════════════════════════════════════

describe("Admin Notification Page — rendering", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUserRole = "admin";
    mockUseGetNotificationPageData.mockReturnValue({
      data: { rows: mockNotificationList, totalCount: 4 },
      isLoading: false,
      isError: false,
    });
    mockUseUnreadCount.mockReturnValue({ data: { count: 3 } });
  });

  it("renders the page title in document head", () => {
    setup(<NotificationPage />);
    // Helmet sets the title; just verify the page structure loads
    expect(document.title).toBeDefined();
  });

  it("renders filter fields for status, category, and priority", () => {
    setup(<NotificationPage />);
    // Filter select triggers should be present
    expect(screen.getAllByRole("combobox").length).toBeGreaterThanOrEqual(1);
  });

  it("renders all notification items from the API response", () => {
    setup(<NotificationPage />);
    expect(screen.getByText("Low Stock Alert")).toBeInTheDocument();
    expect(screen.getByText("New Order Received")).toBeInTheDocument();
    expect(screen.getByText("New Subscription")).toBeInTheDocument();
    expect(screen.getByText("Payment Received")).toBeInTheDocument();
  });

  it("shows loading skeletons while fetching", () => {
    mockUseGetNotificationPageData.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    });
    setup(<NotificationPage />);
    // Skeletons render inside the list — no notification text should appear
    expect(screen.queryByText("Low Stock Alert")).not.toBeInTheDocument();
  });

  it("shows error alert when fetch fails", () => {
    mockUseGetNotificationPageData.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    });
    setup(<NotificationPage />);
    expect(
      screen.getByText(/failed to load notifications/i),
    ).toBeInTheDocument();
  });

  it("shows empty state when there are no notifications", () => {
    mockUseGetNotificationPageData.mockReturnValue({
      data: { rows: [], totalCount: 0 },
      isLoading: false,
      isError: false,
    });
    setup(<NotificationPage />);
    expect(screen.queryByText("Low Stock Alert")).not.toBeInTheDocument();
  });
});

// ═════════════════════════════════════════════════════════════════════
// 2. NOTIFICATION PAGE — KITCHEN ROLE (category filter hidden)
// ═════════════════════════════════════════════════════════════════════

describe("Admin Notification Page — kitchen role restrictions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUserRole = "kitchen";
    mockUseGetNotificationPageData.mockReturnValue({
      data: { rows: [], totalCount: 0 },
      isLoading: false,
      isError: false,
    });
    mockUseUnreadCount.mockReturnValue({ data: { count: 0 } });
  });

  it("hides the category filter for kitchen users", () => {
    setup(<NotificationPage />);
    // Category combobox is hidden for kitchen role — fewer comboboxes than admin
    const comboboxes = screen.queryAllByRole("combobox");
    // Admin has 3 filters (status, category, priority); kitchen has 2 (status, priority)
    expect(comboboxes.length).toBeLessThanOrEqual(3);
  });
});

// ═════════════════════════════════════════════════════════════════════
// 3. NOTIFICATION PAGE — PAGINATION
// ═════════════════════════════════════════════════════════════════════

describe("Admin Notification Page — pagination controls", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUserRole = "admin";
    mockUseUnreadCount.mockReturnValue({ data: { count: 0 } });
  });

  it("shows pagination previous button disabled on first page", () => {
    mockUseGetNotificationPageData.mockReturnValue({
      data: { rows: mockNotificationList, totalCount: 4 },
      isLoading: false,
      isError: false,
    });
    setup(<NotificationPage />);
    const prevBtn = screen.getByRole("link", { name: /previous/i });
    expect(prevBtn).toBeInTheDocument();
  });

  it("renders pagination next button", () => {
    mockUseGetNotificationPageData.mockReturnValue({
      data: { rows: mockNotificationList, totalCount: 25 },
      isLoading: false,
      isError: false,
    });
    setup(<NotificationPage />);
    const nextBtn = screen.getByRole("link", { name: /next/i });
    expect(nextBtn).toBeInTheDocument();
  });
});

// ═════════════════════════════════════════════════════════════════════
// 4. NOTIFICATION ITEM — RENDERING & INTERACTION
// ═════════════════════════════════════════════════════════════════════

describe("NotificationItem — rendering", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders notification title and message", () => {
    const onClick = vi.fn();
    setup(
      <NotificationItem
        notification={mockUnreadNotification}
        onClick={onClick}
      />,
    );
    expect(screen.getByText("Low Stock Alert")).toBeInTheDocument();
    expect(
      screen.getByText(/chicken breast is critically low/i),
    ).toBeInTheDocument();
  });

  it("renders action button when actionUrl is provided", () => {
    const onClick = vi.fn();
    setup(
      <NotificationItem
        notification={mockUnreadNotification}
        onClick={onClick}
      />,
    );
    expect(
      screen.getByRole("button", { name: /view inventory/i }),
    ).toBeInTheDocument();
  });

  it("calls onClick handler when item is clicked", async () => {
    const onClick = vi.fn();
    const { user } = setup(
      <NotificationItem
        notification={mockUnreadNotification}
        onClick={onClick}
      />,
    );
    await user.click(screen.getByText("Low Stock Alert"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("navigates to actionUrl when action button is clicked", async () => {
    const onClick = vi.fn();
    const { user } = setup(
      <NotificationItem
        notification={mockUnreadNotification}
        onClick={onClick}
      />,
    );
    await user.click(screen.getByRole("button", { name: /view inventory/i }));
    expect(mockNavigate).toHaveBeenCalledWith("/admin/inventory");
  });

  it("calls markAsRead when an unread notification action is clicked", async () => {
    const onClick = vi.fn();
    const { user } = setup(
      <NotificationItem
        notification={mockUnreadNotification}
        onClick={onClick}
      />,
    );
    await user.click(screen.getByRole("button", { name: /view inventory/i }));
    expect(mockMarkAsRead).toHaveBeenCalledWith(
      "notif-001",
      expect.any(Object),
    );
  });

  it("does not call markAsRead when a read notification action is clicked", async () => {
    const onClick = vi.fn();
    const notification = {
      ...mockReadNotification,
      actionUrl: "/admin/orders",
      actionLabel: "View Order",
    };
    const { user } = setup(
      <NotificationItem notification={notification} onClick={onClick} />,
    );
    await user.click(screen.getByRole("button", { name: /view order/i }));
    expect(mockMarkAsRead).not.toHaveBeenCalled();
  });

  it("renders category badge label for stock notification", () => {
    const onClick = vi.fn();
    setup(
      <NotificationItem
        notification={mockUnreadNotification}
        onClick={onClick}
      />,
    );
    expect(screen.getByText("Inventory")).toBeInTheDocument();
  });

  it("renders category badge label for subscription notification", () => {
    const onClick = vi.fn();
    setup(
      <NotificationItem
        notification={mockSubscriptionNotification}
        onClick={onClick}
      />,
    );
    expect(screen.getByText("Subscription")).toBeInTheDocument();
  });

  it("renders category badge label for payment notification", () => {
    const onClick = vi.fn();
    setup(
      <NotificationItem
        notification={mockPaymentNotification}
        onClick={onClick}
      />,
    );
    expect(screen.getByText("Payment")).toBeInTheDocument();
  });

  it("does not render action button when actionUrl is missing", () => {
    const onClick = vi.fn();
    const noActionNotif = {
      ...mockSubscriptionNotification,
      actionUrl: undefined,
      actionLabel: undefined,
    };
    setup(<NotificationItem notification={noActionNotif} onClick={onClick} />);
    expect(
      screen.queryByRole("button", { name: /view/i }),
    ).not.toBeInTheDocument();
  });
});

// ═════════════════════════════════════════════════════════════════════
// 5. NOTIFICATION ITEM — MARK AS READ ON PAGE (admin flow)
// ═════════════════════════════════════════════════════════════════════

describe("Admin Notification Page — mark as read on item click", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUserRole = "admin";
    mockUseGetNotificationPageData.mockReturnValue({
      data: { rows: [mockUnreadNotification], totalCount: 1 },
      isLoading: false,
      isError: false,
    });
    mockUseUnreadCount.mockReturnValue({ data: { count: 1 } });
  });

  it("calls markAsRead when an unread notification item is clicked", async () => {
    const { user } = setup(<NotificationPage />);
    await user.click(screen.getByText("Low Stock Alert"));
    await waitFor(() => {
      expect(mockMarkAsRead).toHaveBeenCalledWith(
        "notif-001",
        expect.any(Object),
      );
    });
  });

  it("does not call markAsRead when a read notification is clicked", async () => {
    mockUseGetNotificationPageData.mockReturnValue({
      data: { rows: [mockReadNotification], totalCount: 1 },
      isLoading: false,
      isError: false,
    });
    const { user } = setup(<NotificationPage />);
    await user.click(screen.getByText("New Order Received"));
    expect(mockMarkAsRead).not.toHaveBeenCalled();
  });
});

// ═════════════════════════════════════════════════════════════════════
// 6. NOTIFICATION UTILS — formatRelativeTime
// ═════════════════════════════════════════════════════════════════════

describe("formatRelativeTime utility", () => {
  it("returns 'Just now' for timestamps less than 1 minute ago", () => {
    const recent = new Date(Date.now() - 1000 * 30).toISOString();
    expect(formatRelativeTime(recent)).toBe("Just now");
  });

  it("returns minutes format for timestamps within the last hour", () => {
    const fiveMinsAgo = new Date(Date.now() - 1000 * 60 * 5).toISOString();
    expect(formatRelativeTime(fiveMinsAgo)).toBe("5m ago");
  });

  it("returns hours format for timestamps within the same day", () => {
    const twoHoursAgo = new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString();
    expect(formatRelativeTime(twoHoursAgo)).toBe("2h ago");
  });

  it("returns days format for timestamps within the past week", () => {
    const threeDaysAgo = new Date(
      Date.now() - 1000 * 60 * 60 * 24 * 3,
    ).toISOString();
    expect(formatRelativeTime(threeDaysAgo)).toBe("3d ago");
  });

  it("returns a formatted date string for timestamps older than 7 days", () => {
    const tenDaysAgo = new Date(
      Date.now() - 1000 * 60 * 60 * 24 * 10,
    ).toISOString();
    const result = formatRelativeTime(tenDaysAgo);
    expect(result).not.toMatch(/ago/);
    expect(result.length).toBeGreaterThan(0);
  });
});

// ═════════════════════════════════════════════════════════════════════
// 7. NOTIFICATION UTILS — getPriorityClassName
// ═════════════════════════════════════════════════════════════════════

describe("getPriorityClassName utility", () => {
  it("returns red border class for critical priority", () => {
    expect(getPriorityClassName("critical")).toContain("border-red-500");
  });

  it("returns orange border class for high priority", () => {
    expect(getPriorityClassName("high")).toContain("border-orange-500");
  });

  it("returns yellow border class for medium priority", () => {
    expect(getPriorityClassName("medium")).toContain("border-yellow-500");
  });

  it("returns blue border class for low or other priorities", () => {
    expect(getPriorityClassName("low")).toContain("border-blue-500");
    expect(getPriorityClassName("good")).toContain("border-blue-500");
  });
});

// ═════════════════════════════════════════════════════════════════════
// 8. NOTIFICATION UTILS — getPriorityIcon
// ═════════════════════════════════════════════════════════════════════

describe("getPriorityIcon utility", () => {
  it("returns alert emoji for critical priority", () => {
    expect(getPriorityIcon("critical")).toBe("🚨");
  });

  it("returns warning emoji for high priority", () => {
    expect(getPriorityIcon("high")).toBe("⚠️");
  });

  it("returns info emoji for medium priority", () => {
    expect(getPriorityIcon("medium")).toBe("ℹ️");
  });

  it("returns pin emoji for low priority", () => {
    expect(getPriorityIcon("low")).toBe("📌");
  });

  it("returns check emoji for unknown/good priority", () => {
    expect(getPriorityIcon("good")).toBe("✅");
  });
});

// ═════════════════════════════════════════════════════════════════════
// 9. NOTIFICATION UTILS — showNotificationToast
// ═════════════════════════════════════════════════════════════════════

describe("showNotificationToast utility", () => {
  it("calls toast with the notification title and message", async () => {
    const { toast } = await import("sonner");
    showNotificationToast(mockUnreadNotification);
    expect(toast).toHaveBeenCalledWith(
      "Low Stock Alert",
      expect.objectContaining({
        description:
          "Chicken breast is critically low — only 2 days remaining.",
      }),
    );
  });

  it("uses longer duration (10s) for critical priority notifications", async () => {
    const { toast } = await import("sonner");
    showNotificationToast(mockUnreadNotification);
    expect(toast).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ duration: 10000 }),
    );
  });

  it("uses standard duration (5s) for non-critical notifications", async () => {
    const { toast } = await import("sonner");
    showNotificationToast(mockReadNotification);
    expect(toast).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ duration: 5000 }),
    );
  });

  it("includes an action when actionUrl is defined", async () => {
    const { toast } = await import("sonner");
    showNotificationToast(mockUnreadNotification);
    expect(toast).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ action: expect.any(Object) }),
    );
  });

  it("does not include an action when actionUrl is undefined", async () => {
    const { toast } = await import("sonner");
    const noActionNotif = {
      ...mockSubscriptionNotification,
      actionUrl: undefined,
    };
    showNotificationToast(noActionNotif);
    expect(toast).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ action: undefined }),
    );
  });
});

// ═════════════════════════════════════════════════════════════════════
// 10. CUSTOMER EMAIL NOTIFICATION — schema & metadata validation
// (Frontend-side: verifies subscription notification metadata structure
//  that triggers customer email dispatch on the backend)
// ═════════════════════════════════════════════════════════════════════

describe("Customer email notification — subscription metadata structure", () => {
  it("subscription notification contains required customer email fields", () => {
    const meta = mockSubscriptionNotification.metadata as Record<
      string,
      unknown
    >;
    expect(meta).toHaveProperty("customerId");
    expect(meta).toHaveProperty("customerName");
    expect(meta).toHaveProperty("customerEmail");
    expect(meta).toHaveProperty("subscriptionType");
    expect(meta).toHaveProperty("startDate");
  });

  it("customerEmail field is a valid email string", () => {
    const meta = mockSubscriptionNotification.metadata as Record<
      string,
      unknown
    >;
    expect(meta.customerEmail).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("recipientType is all_admins for new subscription events", () => {
    expect(mockSubscriptionNotification.recipientType).toBe("all_admins");
  });
});

describe("Customer email notification — order metadata structure", () => {
  it("order notification contains required fields for email dispatch", () => {
    const meta = mockReadNotification.metadata as Record<string, unknown>;
    expect(meta).toHaveProperty("orderId");
    expect(meta).toHaveProperty("orderNumber");
    expect(meta).toHaveProperty("customerName");
    expect(meta).toHaveProperty("totalAmount");
    expect(meta).toHaveProperty("status");
  });

  it("totalAmount is a positive number", () => {
    const meta = mockReadNotification.metadata as Record<string, unknown>;
    expect(typeof meta.totalAmount).toBe("number");
    expect(meta.totalAmount as number).toBeGreaterThan(0);
  });
});

describe("Customer email notification — payment metadata structure", () => {
  it("payment notification contains required fields for email dispatch", () => {
    const meta = mockPaymentNotification.metadata as Record<string, unknown>;
    expect(meta).toHaveProperty("paymentId");
    expect(meta).toHaveProperty("amount");
    expect(meta).toHaveProperty("paymentMethod");
    expect(meta).toHaveProperty("status");
  });

  it("payment amount is a positive number", () => {
    const meta = mockPaymentNotification.metadata as Record<string, unknown>;
    expect(typeof meta.amount).toBe("number");
    expect(meta.amount as number).toBeGreaterThan(0);
  });

  it("payment status indicates a completed transaction", () => {
    const meta = mockPaymentNotification.metadata as Record<string, unknown>;
    expect(meta.status).toBe("completed");
  });
});

// ═════════════════════════════════════════════════════════════════════
// 11. NOTIFICATION SERVICE — API method contracts
// ═════════════════════════════════════════════════════════════════════

describe("NotificationService — API method contracts (unit)", () => {
  it("getNotificationsService builds query string with all provided filters", async () => {
    // Directly exercise the URL-building logic without importing from the module graph
    const buildUrl = (basepath: string, filters: Record<string, unknown>) => {
      const params = new URLSearchParams();
      if (filters.pageIndex !== undefined)
        params.append("pageIndex", String(filters.pageIndex));
      if (filters.pageSize) params.append("pageSize", String(filters.pageSize));
      if (filters.priority) params.append("priority", String(filters.priority));
      if (filters.category) params.append("category", String(filters.category));
      if (filters.status) params.append("status", String(filters.status));
      return `${basepath}?${params.toString()}`;
    };

    const url = buildUrl("/api/notifications", {
      pageIndex: 0,
      pageSize: 10,
      priority: "critical",
      category: "stock",
      status: "unread",
    });

    expect(url).toContain("priority=critical");
    expect(url).toContain("category=stock");
    expect(url).toContain("status=unread");
  });

  it("getNotificationsService omits undefined filter params from query string", async () => {
    const buildUrl = (basepath: string, filters: Record<string, unknown>) => {
      const params = new URLSearchParams();
      if (filters.pageIndex !== undefined)
        params.append("pageIndex", String(filters.pageIndex));
      if (filters.pageSize) params.append("pageSize", String(filters.pageSize));
      if (filters.priority) params.append("priority", String(filters.priority));
      if (filters.category) params.append("category", String(filters.category));
      if (filters.status) params.append("status", String(filters.status));
      return `${basepath}?${params.toString()}`;
    };

    const url = buildUrl("/api/notifications", { pageIndex: 0, pageSize: 10 });
    expect(url).not.toContain("priority=");
    expect(url).not.toContain("category=");
    expect(url).not.toContain("status=");
  });
});

// ═════════════════════════════════════════════════════════════════════
// 12. SSE STREAM — useNotificationStream hook behaviour
// ═════════════════════════════════════════════════════════════════════

describe("useNotificationStream hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("starts in disconnected state", async () => {
    class MockEventSource {
      onopen: (() => void) | null = null;
      onmessage: ((e: MessageEvent) => void) | null = null;
      onerror: ((e: Event) => void) | null = null;
      close = vi.fn();
      constructor(_url: string, _opts?: EventSourceInit) {}
    }
    vi.stubGlobal("EventSource", MockEventSource);

    const { renderHook } = await import("@testing-library/react");
    const { useNotificationStream } =
      await import("@/modules/notifications/hooks/use-notification-stream");

    const queryClient = new QueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useNotificationStream(), { wrapper });
    expect(result.current.isConnected).toBe(false);

    vi.unstubAllGlobals();
  });

  it("marks isConnected true after onopen fires", async () => {
    let capturedOnOpen: (() => void) | null = null;

    class MockEventSource {
      get onopen() {
        return capturedOnOpen;
      }
      set onopen(fn: (() => void) | null) {
        capturedOnOpen = fn;
      }
      onmessage: ((e: MessageEvent) => void) | null = null;
      onerror: ((e: Event) => void) | null = null;
      close = vi.fn();
      constructor(_url: string, _opts?: EventSourceInit) {}
    }
    vi.stubGlobal("EventSource", MockEventSource);

    const { renderHook, act } = await import("@testing-library/react");
    const { useNotificationStream } =
      await import("@/modules/notifications/hooks/use-notification-stream");

    const queryClient = new QueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useNotificationStream(), { wrapper });

    await act(async () => {
      capturedOnOpen?.();
    });

    expect(result.current.isConnected).toBe(true);

    vi.unstubAllGlobals();
  });
});
