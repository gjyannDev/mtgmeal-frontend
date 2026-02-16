import { describe, it, vi, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import ResetPasswordPage from "@/modules/auth/pages/ResetPasswordPage";
import { useResetUserPassword } from "@/modules/auth/hooks/auth.hooks";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

vi.mock("@/modules/auth/hooks/auth.hooks", () => ({
  useResetUserPassword: vi.fn(() => ({ mutate: vi.fn() })),
}));

function setup(url: string) {
  const queryClient = new QueryClient();
  window.history.pushState({}, "Test", url);
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ResetPasswordPage />
      </BrowserRouter>
    </QueryClientProvider>,
  );
}

describe("ResetPasswordPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("displays InvalidLinkPage if link is invalid", () => {
    setup("/reset-password?code=&exp=0");

    expect(
      screen.getByRole("heading", { name: /invalid or expired link/i }),
    ).toBeInTheDocument();
  });

  it("shows form when link is valid", () => {
    const future = Date.now() + 1000000;
    setup(`/reset-password?code=abc&exp=${future}`);

    expect(
      screen.getByRole("heading", { name: /^Set New Password$/i }),
    ).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty form", async () => {
    const future = Date.now() + 1000000;
    setup(`/reset-password?code=abc&exp=${future}`);

    fireEvent.click(screen.getByTestId("reset-password-btn"));

    await waitFor(() => {
      expect(screen.getAllByRole("alert")).toHaveLength(2);
    });
  });

  it("submits form with valid data", async () => {
    const future = Date.now() + 1000000;
    const mutateMock = vi.fn();

    (useResetUserPassword as any).mockReturnValue({ mutate: mutateMock });

    setup(`/reset-password?code=abc&exp=${future}`);

    fireEvent.change(screen.getByLabelText(/new password/i), {
      target: { value: "Password123!" },
    });

    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: "Password123!" },
    });

    fireEvent.click(screen.getByTestId("reset-password-btn"));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalled();
    });
  });
});
