import { UserRoleEnum } from "@/modules/user/types/user.types";
import type { RouteObject } from "react-router-dom";
import RoleGuard from "../guards/role.guard";
import { authRoutes } from "./auth.routes";

export const customerRoutes: RouteObject = {
  path: "/",
  lazy: async () => {
    const layout = await import("../../../App");
    return {
      Component: layout.default,
    };
  },
  children: [
    ...authRoutes,
    {
      index: true,
      lazy: async () => ({
        Component: (await import("@/pages/customer/HomePage")).default,
      }),
    },
    {
      path: "/signup",
      lazy: async () => ({
        Component: (await import("../../../modules/auth/pages/SignUpPage"))
          .default,
      }),
    },
    {
      path: "/about-us",
      lazy: async () => ({
        Component: (await import("@/pages/customer/AboutPage")).default,
      }),
    },
    {
      path: "/weekly-menu",
      lazy: async () => ({
        Component: (await import("@/pages/customer/WeeklyMenuPage")).default,
      }),
    },
    {
      path: "/contact",
      lazy: async () => ({
        Component: (await import("@/pages/customer/ContactPage")).default,
      }),
    },
    {
      path: "/meal-plans",
      lazy: async () => ({
        Component: (
          await import("@/modules/meal-plans/pages/customer/MealPlansPage")
        ).default,
      }),
    },
    {
      path: "/meal-plans/:id",
      lazy: async () => ({
        Component: (
          await import(
            "@/modules/meal-plans/pages/customer/MealPlanDetailsPage"
          )
        ).default,
      }),
    },
    {
      element: (
        <RoleGuard requiredRole={UserRoleEnum.customer} signInPath="/signin" />
      ),
      children: [
        {
          path: "profile",
          lazy: async () => ({
            Component: (
              await import("@/modules/user/pages/customer/UserProfilePage")
            ).default,
          }),
        },
        {
          path: "payment/checkout",
          lazy: async () => ({
            Component: (await import("@/modules/payment/pages/CheckoutPage"))
              .default,
          }),
        },
        {
          path: "checkout/success",
          lazy: async () => ({
            Component: (
              await import("@/modules/payment/pages/SuccessPaymentPage")
            ).default,
          }),
        },
        {
          path: "checkout/cancel",
          lazy: async () => ({
            Component: (
              await import("@/modules/payment/pages/CancelPaymentPage")
            ).default,
          }),
        },
        {
          path: "my-orders",
          lazy: async () => ({
            Component: (
              await import("@/modules/orders/pages/customer/MyOrdersPage")
            ).default,
          }),
        },
        {
          path: "/my-orders/:id",
          lazy: async () => ({
            Component: (
              await import(
                "@/modules/orders/pages/customer/OrderSubcriptionDetailsPage"
              )
            ).default,
          }),
        },
        {
          path: "/your-cart",
          lazy: async () => ({
            Component: (
              await import("@/modules/meal-plans/pages/customer/YourCartPage")
            ).default,
          }),
        },
      ],
    },
  ],
};
