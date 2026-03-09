import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SignInPage from "@/modules/auth/pages/SignInPage";

// ── Mocks ──────────────────────────────────────────────────────────

const customerSignInMutate = vi.fn();
const adminSignInMutate = vi.fn();
const kitchenSignInMutate = vi.fn();

vi.mock("@/modules/auth/hooks/auth.hooks", () => ({
  useCustomerSignIn: vi.fn(() => ({
    mutate: customerSignInMutate,
    isPending: false,
  })),
  useAdminSignIn: vi.fn(() => ({
    mutate: adminSignInMutate,
    isPending: false,
  })),
  useKitchenSignIn: vi.fn(() => ({
    mutate: kitchenSignInMutate,
    isPending: false,
  })),
  useSignUp: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

vi.mock("react-helmet-async", () => ({
  Helmet: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// ── Helpers ────────────────────────────────────────────────────────

function setup(path = "/signin") {
  const user = userEvent.setup();
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  window.history.pushState({}, "Sign In", path);

  const utils = render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <SignInPage />
      </BrowserRouter>
    </QueryClientProvider>,
  );

  return { user, ...utils };
}

// ── Customer Sign In ───────────────────────────────────────────────

describe("Sign In — Customer can sign in to the website", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("can see the sign-in page with correct heading", () => {
    setup();

    expect(screen.getByText(/sign in to your account/i)).toBeInTheDocument();
  });

  it("can see the welcome subtitle", () => {
    setup();

    expect(
      screen.getByText(/welcome back! please enter your details\./i),
    ).toBeInTheDocument();
  });

  it("can see email and password fields", () => {
    setup();

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("can see a link to sign up for new users", () => {
    setup();

    expect(screen.getByText(/don't have an account\?/i)).toBeInTheDocument();
    const signUpLink = screen.getByRole("link", { name: /sign up/i });
    expect(signUpLink).toHaveAttribute("href", "/signup");
  });

  it("can see the forgot password link", () => {
    setup();

    expect(
      screen.getByRole("link", { name: /forgot password/i }),
    ).toBeInTheDocument();
  });

  it("shows validation errors when submitting an empty form", async () => {
    const { user } = setup();

    await user.click(screen.getByTestId("auth-signin-btn"));

    await waitFor(() => {
      const alerts = screen.getAllByRole("alert");
      expect(alerts.length).toBeGreaterThanOrEqual(2);
    });
  });

  it("shows an error for invalid email format", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "bad-email");
    await user.click(screen.getByTestId("auth-signin-btn"));

    await waitFor(() => {
      expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
    });
  });

  it("shows an error when password is too short", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "user@example.com");
    await user.type(screen.getByLabelText("Password"), "Ab1!");
    await user.click(screen.getByTestId("auth-signin-btn"));

    await waitFor(() => {
      expect(
        screen.getByText(/password must be atleast 8 characters/i),
      ).toBeInTheDocument();
    });
  });

  it("can sign in with valid credentials", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "customer@example.com");
    await user.type(screen.getByLabelText("Password"), "Password123!");
    await user.click(screen.getByTestId("auth-signin-btn"));

    await waitFor(() => {
      expect(customerSignInMutate).toHaveBeenCalledWith(
        {
          email: "customer@example.com",
          password: "Password123!",
        },
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });
  });

  it("does not call sign in when form has validation errors", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "invalid");
    await user.type(screen.getByLabelText("Password"), "short");
    await user.click(screen.getByTestId("auth-signin-btn"));

    await waitFor(() => {
      expect(customerSignInMutate).not.toHaveBeenCalled();
    });
  });

  it("shows the sign-in button with correct label", () => {
    setup();

    expect(screen.getByTestId("auth-signin-btn")).toHaveTextContent(/sign in/i);
  });

  it("does not show confirm password field on sign-in", () => {
    setup();

    expect(screen.queryByLabelText("Confirm Password")).not.toBeInTheDocument();
  });
});

// ── Admin Sign In ──────────────────────────────────────────────────

describe("Sign In — Admin can sign in to the dashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("can see the admin sign-in heading", () => {
    setup("/admin/signin");

    expect(screen.getByText(/admin dashboard sign in/i)).toBeInTheDocument();
  });

  it("does not show the customer subtitle", () => {
    setup("/admin/signin");

    expect(
      screen.queryByText(/welcome back! please enter your details\./i),
    ).not.toBeInTheDocument();
  });

  it("does not show the sign-up link", () => {
    setup("/admin/signin");

    expect(
      screen.queryByRole("link", { name: /sign up/i }),
    ).not.toBeInTheDocument();
  });

  it("does not show the forgot password link", () => {
    setup("/admin/signin");

    expect(
      screen.queryByRole("link", { name: /forgot password/i }),
    ).not.toBeInTheDocument();
  });

  it("can sign in with valid admin credentials", async () => {
    const { user } = setup("/admin/signin");

    await user.type(screen.getByLabelText("Email"), "admin@example.com");
    await user.type(screen.getByLabelText("Password"), "AdminPass1!");
    await user.click(screen.getByTestId("auth-signin-btn"));

    await waitFor(() => {
      expect(adminSignInMutate).toHaveBeenCalledWith(
        {
          email: "admin@example.com",
          password: "AdminPass1!",
        },
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });
  });
});

// ── Kitchen Staff Sign In ──────────────────────────────────────────

describe("Sign In — Kitchen staff can sign in to the dashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("can see the kitchen staff sign-in heading", () => {
    setup("/kitchen/signin");

    expect(screen.getByText(/kitchen staff sign in/i)).toBeInTheDocument();
  });

  it("can sign in with valid kitchen staff credentials", async () => {
    const { user } = setup("/kitchen/signin");

    await user.type(screen.getByLabelText("Email"), "kitchen@example.com");
    await user.type(screen.getByLabelText("Password"), "KitchenPass1!");
    await user.click(screen.getByTestId("auth-signin-btn"));

    await waitFor(() => {
      expect(kitchenSignInMutate).toHaveBeenCalledWith(
        {
          email: "kitchen@example.com",
          password: "KitchenPass1!",
        },
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });
  });
});

// ── Rider Sign In ──────────────────────────────────────────────────

describe("Sign In — Rider can see the sign-in page", () => {
  it("can see the rider sign-in heading", () => {
    setup("/rider/signin");

    expect(screen.getByText(/rider dashboard sign in/i)).toBeInTheDocument();
  });

  it("does not show the customer subtitle", () => {
    setup("/rider/signin");

    expect(
      screen.queryByText(/welcome back! please enter your details\./i),
    ).not.toBeInTheDocument();
  });

  it("does not show the sign-up link", () => {
    setup("/rider/signin");

    expect(
      screen.queryByRole("link", { name: /sign up/i }),
    ).not.toBeInTheDocument();
  });
});
