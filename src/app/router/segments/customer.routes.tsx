import type { RouteObject } from "react-router-dom";

export const customerRoutes: RouteObject = {
  path: "/",
  lazy: async () => {
    const layout = await import("../../../App");
    return {
      Component: layout.default,
    };
  },
  children: [
    {
      path: "/signin",
      lazy: async () => ({
        Component: (await import("../../../modules/user/pages/SignInPage"))
          .default,
      }),
    },
    {
      path: "/signup",
      lazy: async () => ({
        Component: (await import("../../../modules/user/pages/SignUpPage"))
          .default,
      }),
    },
    {
      path: "/email/verify/:code",
      lazy: async () => ({
        Component: (await import("../../../modules/user/pages/VerifyEmailPage"))
          .default,
      }),
    },
    {
      path: "/email/verify",
      lazy: async () => ({
        Component: (
          await import("../../../modules/user/pages/EmailSentPage")
        ).default,
      }),
    },
    {
      path: "/password/forgot",
      lazy: async () => ({
        Component: (
          await import("../../../modules/user/pages/ForgotPasswordPage")
        ).default,
      }),
    },
    {
      path: "/email/reset",
      lazy: async () => ({
        Component: (
          await import("../../../modules/user/pages/EmailSentPage")
        ).default,
      }),
    },
    {
      path: "/password/reset",
      lazy: async () => ({
        Component: (
          await import("../../../modules/user/pages/EmailSentPage")
        ).default,
      }),
    },
  ],
};
