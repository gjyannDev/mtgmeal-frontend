import type { RouteObject } from "react-router-dom";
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
      path: "/signup",
      lazy: async () => ({
        Component: (await import("../../../modules/user/pages/SignUpPage"))
          .default,
      }),
    },
    {
      path: "/profile",
      lazy: async () => ({
        Component: (await import("@/modules/customer/pages/UserProfilePage"))
          .default,
      }),
    },
  ],
};
