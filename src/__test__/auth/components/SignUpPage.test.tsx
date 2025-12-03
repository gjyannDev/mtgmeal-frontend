import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SignUpPage from "@/modules/auth/pages/SignUpPage";

vi.mock("@/modules/auth/components/AuthForm", () => ({
  default: () => <div data-testid="auth-form">Mocked AuthForm</div>,
}));

describe("SignUpPage", () => {
  it("shows the page title", () => {
    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/welcome to mtg meal/i)
    ).toBeInTheDocument();
  });

  it("shows the subtitle text", () => {
    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/almost there! just enter your details/i)
    ).toBeInTheDocument();
  });

  it("renders the AuthForm component", () => {
    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    expect(screen.getByTestId("auth-form")).toBeInTheDocument();
  });

  it("shows the sign-in link with correct route", () => {
    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    const signInLink = screen.getByRole("link", { name: /sign in/i });
    expect(signInLink).toBeInTheDocument();
    expect(signInLink).toHaveAttribute("href", "/signin");
  });

  it("shows the 'Already have an account?' text", () => {
    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/already have an account\?/i)
    ).toBeInTheDocument();
  });
});
