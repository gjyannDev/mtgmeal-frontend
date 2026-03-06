import { UserRoleEnum } from "@/modules/user/types/user.types";
import type { RouteObject } from "react-router-dom";
import RoleGuard from "../guards/role.guard";

export const adminRoutes: RouteObject = {
  path: "/admin",
  children: [
    {
      path: "signin",
      lazy: async () => ({
        Component: (await import("@/modules/auth/pages/SignInPage")).default,
      }),
    },
    {
      element: (
        <RoleGuard
          requiredRole={UserRoleEnum.admin}
          signInPath="/admin/signin"
        />
      ),
      children: [
        {
          lazy: async () => {
            const layout = await import("@/layouts/admin.layout");
            return { Component: layout.default };
          },
          children: [
            {
              index: true,
              lazy: async () => ({
                Component: (
                  await import("@/modules/dashboard/pages/admin/AdminDashboardPage")
                ).default,
              }),
            },
            {
              path: "meal-plan-builder",
              lazy: async () => ({
                Component: (
                  await import("@/modules/meal-plans/pages/admin/MealPlanBuilderPage")
                ).default,
              }),
            },
            {
              path: "weekly-menu-builder",
              lazy: async () => ({
                Component: (
                  await import("@/modules/meal-plans/pages/admin/WeeklyMenuBuilderPage")
                ).default,
              }),
            },
            {
              path: "weekly-menu-builder/create-menu",
              lazy: async () => ({
                Component: (
                  await import("@/modules/meal-plans/pages/admin/WeeklyMenuCreatePage")
                ).default,
              }),
            },
            {
              path: "weekly-menu-builder/:id/edit",
              lazy: async () => ({
                Component: (
                  await import("@/modules/meal-plans/pages/admin/WeeklyMenuEditPage")
                ).default,
              }),
            },
            {
              path: "sale-transactions",
              lazy: async () => ({
                Component: (
                  await import("@/modules/sales/pages/SalesTransactionsPage")
                ).default,
              }),
            },
            {
              path: "daily-kitchen-view",
              lazy: async () => ({
                Component: (
                  await import("@/modules/orders/pages/admin/DailyKitcheViewPage")
                ).default,
              }),
            },
            {
              path: "delivery-board",
              lazy: async () => ({
                Component: (
                  await import("@/modules/delivery/pages/DeliveryBoardPage")
                ).default,
              }),
            },
            {
              path: "route-optimizer",
              lazy: async () => ({
                Component: (
                  await import("@/modules/delivery/pages/RouteOptimizerPage")
                ).default,
              }),
            },
            {
              path: "rider-tracking",
              lazy: async () => ({
                Component: (
                  await import("@/modules/delivery/pages/RiderTrackingPage")
                ).default,
              }),
            },
            {
              path: "inventory/item-library",
              lazy: async () => ({
                Component: (
                  await import("@/modules/inventory/pages/ItemLibraryPage")
                ).default,
              }),
            },
            {
              path: "inventory/meal-library",
              lazy: async () => ({
                Component: (
                  await import("@/modules/inventory/pages/MealLibraryPage")
                ).default,
              }),
            },
            {
              path: "inventory/purchase-requests",
              lazy: async () => ({
                Component: (
                  await import("@/modules/inventory/pages/PurchaseRequestPage")
                ).default,
              }),
            },
            {
              path: "inventory/purchase-requests/:id",
              lazy: async () => ({
                Component: (
                  await import("@/modules/inventory/pages/PurchaseRequestDetailPage")
                ).default,
              }),
            },
            {
              path: "notifications",
              lazy: async () => ({
                Component: (
                  await import("@/modules/notifications/pages/admin/NotificationPage")
                ).default,
              }),
            },
            {
              path: "sales-report",
              lazy: async () => ({
                Component: (
                  await import("@/modules/sales/pages/SalesReportPage")
                ).default,
              }),
            },
            {
              path: "customers",
              lazy: async () => ({
                Component: (
                  await import("@/modules/user/pages/admin/CustomerPage")
                ).default,
              }),
            },
            {
              path: "users",
              lazy: async () => ({
                Component: (
                  await import("@/modules/user/pages/admin/UsersPage")
                ).default,
              }),
            },
            {
              path: "settings",
              lazy: async () => ({
                Component: (
                  await import("@/modules/user/pages/admin/AdminSettingsPage")
                ).default,
              }),
            },
            {
              path: "my-orders",
              lazy: async () => ({
                Component: (
                  await import("@/modules/orders/pages/admin/AdminMyOrderPage")
                ).default,
              }),
            },
            {
              path: "my-orders/delivered/:taskId",
              lazy: async () => ({
                Component: (
                  await import("@/modules/orders/pages/admin/DeliveredOrderDetailPage")
                ).default,
              }),
            },
            {
              path: "my-orders/cancellations/:requestId",
              lazy: async () => ({
                Component: (
                  await import("@/modules/orders/pages/admin/CancellationRequestDetailPage")
                ).default,
              }),
            },
          ],
        },
      ],
    },
  ],
};
