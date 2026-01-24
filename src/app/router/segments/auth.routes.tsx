import type { RouteObject } from "react-router-dom";

export const authRoutes: RouteObject[] = [
  {
    path: "/signin",
    lazy: async () => ({
      Component: (await import("../../../modules/auth/pages/SignInPage"))
        .default,
    }),
  },
  {
    path: "/email/verify/:code",
    lazy: async () => ({
      Component: (await import("../../../modules/auth/pages/VerifyEmailPage"))
        .default,
    }),
  },
  {
    path: "/email/verify",
    lazy: async () => ({
      Component: (await import("../../../modules/auth/pages/EmailSentPage"))
        .default,
    }),
  },
  {
    path: "/onboarding",
    lazy: async () => ({
      Component: (
        await import("../../../modules/onboarding/pages/OnboardingPage")
      ).default,
    }),
  },
  {
    path: "/password/forgot",
    lazy: async () => ({
      Component: (
        await import("../../../modules/auth/pages/ForgotPasswordPage")
      ).default,
    }),
  },
  {
    path: "/email/reset",
    lazy: async () => ({
      Component: (await import("../../../modules/auth/pages/EmailSentPage"))
        .default,
    }),
  },
  {
    path: "/password/reset",
    lazy: async () => ({
      Component: (await import("../../../modules/auth/pages/ResetPasswordPage"))
        .default,
    }),
  },
];
