import type { RouteObject } from "react-router-dom";

export const riderRoutes: RouteObject = {
  path: "/rider",
  lazy: async () => {
    const layout = await import("../../../shared/layouts/rider.layout");
    return {
      Component: layout.default,
    };
  },
  children: [],
};
