import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import AuthForm from "@/modules/auth/components/AuthForm";

import {
  useCustomerSignIn,
  useAdminSignIn,
  useSignUp,
} from "@/modules/auth/hooks/auth.hooks";

vi.mock("@/modules/auth/hooks/auth.hooks", () => ({
  useCustomerSignIn: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useAdminSignIn: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
  useSignUp: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function setup(pathname: string) {
  const queryClient = new QueryClient();
  window.history.pushState({}, "Test", pathname);

  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthForm />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

describe("AuthForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows validation errors when submitting empty sign-in form", async () => {
    setup("/signin");

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getAllByRole("alert")).toHaveLength(2); // email + password
    });
  });

  it("shows validation errors in sign-up form", async () => {
    setup("/signup");

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(screen.getAllByRole("alert")).toHaveLength(3); // email + password + confirm password
    });
  });

  it("submits customer sign-in with valid data", async () => {
    const mutateMock = vi.fn();
    (useCustomerSignIn as any).mockReturnValue({ mutate: mutateMock });

    setup("/signin");

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "test@mail.com" },
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "Password123!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalled();
    });
  });

  it("submits admin sign-in with valid data", async () => {
    const mutateMock = vi.fn();
    (useAdminSignIn as any).mockReturnValue({ mutate: mutateMock });

    setup("/admin/signin");

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "admin@mail.com" },
    });

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "AdminPass1!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalled();
    });
  });

  it("submits customer sign-up", async () => {
    const mutateMock = vi.fn();
    (useSignUp as any).mockReturnValue({ mutate: mutateMock });

    setup("/signup");

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "new@mail.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "Password123!" },
    });
    fireEvent.change(screen.getByLabelText("Confirm Password"), {
      target: { value: "Password123!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalled();
    });
  });

  it("shows Forgot Password link only for customer sign-in", () => {
    setup("/signin");

    expect(
      screen.getByRole("link", { name: /forgot password/i })
    ).toBeInTheDocument();
  });

  it("does NOT show Forgot Password on signup", () => {
    setup("/signup");

    expect(
      screen.queryByRole("link", { name: /forgot password/i })
    ).not.toBeInTheDocument();
  });

  it("does NOT show Forgot Password for admin sign-in", () => {
    setup("/admin/signin");

    expect(
      screen.queryByRole("link", { name: /forgot password/i })
    ).not.toBeInTheDocument();
  });
});
