import type { RouteObject } from "react-router-dom";
import RoleGuard from "../guards/role.guard";

export const adminRoutes: RouteObject = {
  path: "/admin",
  lazy: async () => {
    const layout = await import("@/layouts/admin.layout");

    return {
      Component: layout.default,
    };
  },
  children: [
    {
      element: <RoleGuard allowedRoles={["admin"]} />,
      children: [
        // {
        //   index: true,
        //   lazy: async () => ({
        //     Component: (
        //       await import("@/modules/admin/pages/DashboardPage")
        //     ).default,
        //   }),
        // },
        // {
        //   path: "orders",
        //   lazy: async () => ({
        //     Component: (
        //       await import("@/modules/admin/pages/OrdersPage")
        //     ).default,
        //   }),
        // },
      ],
    },
  ],
};
