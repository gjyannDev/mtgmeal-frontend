import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SignUpPage from "@/modules/auth/pages/SignUpPage";

// ── Mocks ──────────────────────────────────────────────────────────

const signUpMutate = vi.fn();

vi.mock("@/modules/auth/hooks/auth.hooks", () => ({
  useCustomerSignIn: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useAdminSignIn: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useKitchenSignIn: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useSignUp: vi.fn(() => ({ mutate: signUpMutate, isPending: false })),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

vi.mock("react-helmet-async", () => ({
  Helmet: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// ── Helpers ────────────────────────────────────────────────────────

function setup() {
  const user = userEvent.setup();
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  window.history.pushState({}, "Sign Up", "/signup");

  const utils = render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <SignUpPage />
      </BrowserRouter>
    </QueryClientProvider>,
  );

  return { user, ...utils };
}

// ── Tests ──────────────────────────────────────────────────────────

describe("Sign Up — User can create an account", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("can see the sign-up page with title and subtitle", () => {
    setup();

    expect(screen.getByText(/welcome to mtg meal/i)).toBeInTheDocument();
    expect(
      screen.getByText(/almost there! just enter your details/i),
    ).toBeInTheDocument();
  });

  it("can see email, password, and confirm password fields", () => {
    setup();

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirm Password")).toBeInTheDocument();
  });

  it("can see the privacy policy checkbox", () => {
    setup();

    expect(
      screen.getByText(/by signing up, you agree to our/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /privacy policy/i }),
    ).toBeInTheDocument();
  });

  it("can see a link to sign in if already has an account", () => {
    setup();

    expect(screen.getByText(/already have an account\?/i)).toBeInTheDocument();
    const signInLink = screen.getByRole("link", { name: /sign in/i });
    expect(signInLink).toHaveAttribute("href", "/signin");
  });

  it("shows validation errors when submitting an empty form", async () => {
    const { user } = setup();

    await user.click(screen.getByTestId("auth-signup-btn"));

    await waitFor(() => {
      const alerts = screen.getAllByRole("alert");
      expect(alerts.length).toBeGreaterThanOrEqual(3);
    });
  });

  it("shows an error for invalid email format", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "not-an-email");
    await user.click(screen.getByTestId("auth-signup-btn"));

    await waitFor(() => {
      expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
    });
  });

  it("shows an error when password is too short", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Password"), "Ab1!");
    await user.type(screen.getByLabelText("Confirm Password"), "Ab1!");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByTestId("auth-signup-btn"));

    await waitFor(() => {
      expect(
        screen.getAllByText(/password must be atleast 8 characters/i).length,
      ).toBeGreaterThanOrEqual(1);
    });
  });

  it("shows an error when password lacks required character types", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Password"), "alllowercase");
    await user.click(screen.getByTestId("auth-signup-btn"));

    await waitFor(() => {
      expect(
        screen.getByText(/must include upper, lower, number, and symbol/i),
      ).toBeInTheDocument();
    });
  });

  it("shows an error when passwords do not match", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Password"), "Password123!");
    await user.type(screen.getByLabelText("Confirm Password"), "Different1!");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByTestId("auth-signup-btn"));

    await waitFor(() => {
      expect(screen.getByText(/password do not match/i)).toBeInTheDocument();
    });
  });

  it("can create an account with valid details", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "newuser@example.com");
    await user.type(screen.getByLabelText("Password"), "Password123!");
    await user.type(screen.getByLabelText("Confirm Password"), "Password123!");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByTestId("auth-signup-btn"));

    await waitFor(() => {
      expect(signUpMutate).toHaveBeenCalledWith(
        {
          email: "newuser@example.com",
          password: "Password123!",
          confirmPassword: "Password123!",
          agreedToPrivacyPolicy: true,
        },
        expect.objectContaining({
          onSuccess: expect.any(Function),
          onError: expect.any(Function),
        }),
      );
    });
  });

  it("does not submit when privacy policy is not accepted", async () => {
    const { user } = setup();

    await user.type(screen.getByLabelText("Email"), "newuser@example.com");
    await user.type(screen.getByLabelText("Password"), "Password123!");
    await user.type(screen.getByLabelText("Confirm Password"), "Password123!");
    // Deliberately skip checking the privacy policy checkbox
    await user.click(screen.getByTestId("auth-signup-btn"));

    await waitFor(() => {
      expect(signUpMutate).not.toHaveBeenCalled();
    });
  });

  it("shows the sign-up button with correct label", () => {
    setup();

    expect(screen.getByTestId("auth-signup-btn")).toHaveTextContent(/sign up/i);
  });
});
