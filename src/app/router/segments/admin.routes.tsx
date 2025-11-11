import type { RouteObject } from "react-router-dom";

export const adminRoutes: RouteObject = {
  path: "/admin",
  lazy: async () => {
    const layout = await import("../../../shared/layouts/admin.layout");
    return {
      Component: layout.default,
    };
  },
  children: [],
};
