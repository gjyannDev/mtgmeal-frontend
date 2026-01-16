import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CancelPaymentPage from "@/modules/payment/pages/CancelPaymentPage";

vi.mock("@/assets/images/cancel-img.svg", () => ({
  default: "cancel-img.svg",
}));

describe("CancelPaymentPage", () => {
  const renderPage = () =>
    render(
      <MemoryRouter>
        <CancelPaymentPage />
      </MemoryRouter>
    );

  it("shows the cancellation image", () => {
    renderPage();

    const image = screen.getByAltText(
      /payment cancellation illustration/i
    );
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "cancel-img.svg");
  });

  it("displays the correct heading and message", () => {
    renderPage();

    expect(
      screen.getByRole("heading", { name: /payment cancelled/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/your payment has been cancelled/i)
    ).toBeInTheDocument();
  });

  it("renders a Return Home link that points to 'Home'", () => {
    renderPage();

    const link = screen.getByRole("link", { name: /return home/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/");
  });
});
