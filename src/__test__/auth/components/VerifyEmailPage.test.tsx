import { vi } from "vitest";
import { render, screen } from "@testing-library/react";
import VerifyEmailPage from "@/modules/auth/pages/VerifyEmailPage";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Mock SVG
vi.mock("../../../assets/images/email-read.svg", () => ({
  default: "mocked-logo",
}));

// Correct mock path for React Query hook
const mockUseVerifyEmail = vi.fn();
vi.mock("../../../modules/auth/hooks/auth.hooks", () => ({
  useVerifyEmail: (...args: unknown[]) => mockUseVerifyEmail(...args),
}));

// Renderer with Router + QueryClientProvider
function renderWithProviders(ui: React.ReactNode, initialEntries: string[]) {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/verify/:code?" element={ui} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe("VerifyEmailPage", () => {
  test("shows success message when email is verified", () => {
    mockUseVerifyEmail.mockReturnValue({ isSuccess: true, isError: false });

    renderWithProviders(<VerifyEmailPage />, ["/verify/123"]);
    expect(
      screen.getByText(/email successfully verified/i),
    ).toBeInTheDocument();
  });

  test("shows invalid link message when verification fails", () => {
    mockUseVerifyEmail.mockReturnValue({ isSuccess: false, isError: true });

    renderWithProviders(<VerifyEmailPage />, ["/verify/bad"]);
    expect(screen.getByText(/invalid link/i)).toBeInTheDocument();
    expect(
      screen.getByText(/the link is either invalid or expired/i),
    ).toBeInTheDocument();
  });

  test("renders mocked SVG", () => {
    mockUseVerifyEmail.mockReturnValue({ isSuccess: true, isError: false });

    renderWithProviders(<VerifyEmailPage />, ["/verify/xyz"]);
    const img = screen.getByAltText(/email png/i);
    expect(img).toBeInTheDocument();
    expect(img.getAttribute("src")).toContain("mocked-logo");
  });

  test("Back to home button exists", () => {
    mockUseVerifyEmail.mockReturnValue({ isSuccess: true, isError: false });

    renderWithProviders(<VerifyEmailPage />, ["/verify/abc"]);
    const link = screen.getByRole("link", { name: /back to home/i });
    expect(link).toBeInTheDocument();
    expect(link.getAttribute("href")).toBe("/");
  });
});
