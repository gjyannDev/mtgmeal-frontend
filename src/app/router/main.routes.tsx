import type { RouteObject } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import { adminRoutes } from "./segments/admin.routes";
import { customerRoutes } from "./segments/customer.routes";
import { riderRoutes } from "./segments/rider.routes";

const routes: RouteObject[] = [
  customerRoutes,
  adminRoutes,
  riderRoutes,
  {
    path: "*",
    lazy: async () => {
      const not_found = await import("../../shared/pages/errors/NotFoundPage");
      return {
        Component: not_found.default,
      };
    },
  },
];

export const mainRouter = createBrowserRouter(routes);
