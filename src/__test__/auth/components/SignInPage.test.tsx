import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SignInPage from "@/modules/auth/pages/SignInPage";

vi.mock("@/modules/auth/components/AuthForm", () => ({
  default: () => <div data-testid="auth-form">Mocked AuthForm</div>,
}));

describe("SignInPage", () => {
  const renderWithPath = (path: string) =>
    render(
      <MemoryRouter initialEntries={[path]}>
        <SignInPage />
      </MemoryRouter>
    );

  // Customer

  it("shows correct header for customer", () => {
    renderWithPath("/signin");

    expect(
      screen.getByText(/sign in to your account/i)
    ).toBeInTheDocument();
  });

  it("shows subtitle only for customer", () => {
    renderWithPath("/signin");

    expect(
      screen.getByText(/welcome back! please enter your details\./i)
    ).toBeInTheDocument();
  });

  it("shows sign up link for customer", () => {
    renderWithPath("/signin");

    const link = screen.getByRole("link", { name: /sign up/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/signup");
  });

  // Admin

  it("shows correct header for admin", () => {
    renderWithPath("/admin/signin");

    expect(
      screen.getByText(/admin dashboard sign in/i)
    ).toBeInTheDocument();
  });

  it("not showing customer subtitle for admin", () => {
    renderWithPath("/admin/signin");

    expect(
      screen.queryByText(/welcome back! please enter your details\./i)
    ).not.toBeInTheDocument();
  });

  it("not showing sign up link for admin", () => {
    renderWithPath("/admin/signin");

    expect(screen.queryByRole("link", { name: /sign up/i })).not.toBeInTheDocument();
  });

  // Rider

  it("shows correct header for rider", () => {
    renderWithPath("/rider/signin");

    expect(
      screen.getByText(/rider dashboard sign in/i)
    ).toBeInTheDocument();
  });

  it("not showing customer subtitle for rider", () => {
    renderWithPath("/rider/signin");

    expect(
      screen.queryByText(/welcome back! please enter your details\./i)
    ).not.toBeInTheDocument();
  });

  it("not showing sign up link for rider", () => {
    renderWithPath("/rider/signin");

    expect(screen.queryByRole("link", { name: /sign up/i })).not.toBeInTheDocument();
  });

  it("always renders AuthForm", () => {
    renderWithPath("/signin");

    expect(screen.getByTestId("auth-form")).toBeInTheDocument();
  });
});
