import { describe, it, vi, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ForgotPasswordPage from "@/modules/auth/pages/ForgotPasswordPage";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual: any = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mutateMock = vi.fn();
vi.mock("@/modules/auth/hooks/auth.hooks", () => ({
  useSendPasswordResetEmail: () => ({
    mutate: mutateMock,
  }),
}));

describe("ForgotPasswordPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const setup = () =>
    render(
      <MemoryRouter>
        <ForgotPasswordPage />
      </MemoryRouter>
    );

  it("shows the Reset Password page", () => {
    setup();
    expect(screen.getByText("Reset Password")).toBeInTheDocument();
    expect(
      screen.getByText("No worries, we'll send you reset password instructions.")
    ).toBeInTheDocument();
  });

  it("shows validation error when email is empty", async () => {
  setup();

  fireEvent.click(screen.getByRole("button", { name: /send email/i }));

  expect(await screen.findByRole("alert")).toHaveTextContent("Email is required");
  });


  it("calls mutation with correct email on submit", async () => {
  setup();

  fireEvent.change(screen.getByPlaceholderText("Enter email"), {
    target: { value: "test@example.com" },
  });

  fireEvent.click(screen.getByRole("button", { name: /send email/i }));

  await waitFor(() => {
    expect(mutateMock).toHaveBeenCalledTimes(1);
  });

  expect(mutateMock).toHaveBeenCalledWith(
    "test@example.com",
    expect.any(Object)
  );
  });


  it("handles successful password reset submission", async () => {
  setup();

  fireEvent.change(screen.getByPlaceholderText("Enter email"), {
    target: { value: "test@example.com" },
  });

  fireEvent.click(screen.getByRole("button", { name: /send email/i }));

  // wait for mutation to be triggered
  await waitFor(() => {
    expect(mutateMock).toHaveBeenCalledTimes(1);
  });

  const callOptions = mutateMock.mock.calls[0][1];
  callOptions.onSuccess();

  const { toast } = await import("sonner");

  expect(toast.success).toHaveBeenCalledWith("Password reset email sent!");
  expect(mockNavigate).toHaveBeenCalledWith("/email/reset", {
    state: { email: "test@example.com" },
  });
  });


  it("handles failed password reset submission", async () => {
  setup();

  fireEvent.change(screen.getByPlaceholderText("Enter email"), {
    target: { value: "test@example.com" },
  });

  fireEvent.click(screen.getByRole("button", { name: /send email/i }));

  // wait for the form to submit + mutation to execute
  await waitFor(() => {
    expect(mutateMock).toHaveBeenCalledTimes(1);
  });

  // NOW it's safe to access mock.calls
  const callOptions = mutateMock.mock.calls[0][1];

  // fire the onError handler
  callOptions.onError();

  const { toast } = await import("sonner");
  expect(toast.error).toHaveBeenCalledWith(
    "Failed to send password reset email."
  );
  });

});
