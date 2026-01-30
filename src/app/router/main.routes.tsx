import type { RouteObject } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import { adminRoutes } from "./segments/admin.routes";
import { customerRoutes } from "./segments/customer.routes";

const routes: RouteObject[] = [
  customerRoutes,
  adminRoutes,
  {
    path: "*",
    lazy: async () => {
      const not_found = await import("@/pages/NotFoundPage");
      return {
        Component: not_found.default,
      };
    },
  },
];

export const mainRouter = createBrowserRouter(routes);
