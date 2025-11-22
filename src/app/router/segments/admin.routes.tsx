import { UserRoleEnum } from "@/modules/user/types/user.types";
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
      path: "/admin/signin",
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
          index: true,
          lazy: async () => ({
            Component: (
              await import("@/modules/dashboard/pages/admin/AdminDashboardPage")
            ).default,
          }),
        },
      ],
    },
  ],
};
