import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SuccessPaymentPage from "@/modules/payment/pages/SuccessPaymentPage";

vi.mock("@/assets/images/success-img.svg", () => ({
  default: "success-img.svg",
}));

describe("SuccessPaymentPage", () => {
  const renderPage = () =>
    render(
      <MemoryRouter>
        <SuccessPaymentPage />
      </MemoryRouter>
    );

  it("shows the success image", () => {
    renderPage();

    const image = screen.getByAltText(/payment successfull illustration/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "success-img.svg");
  });

  it("displays the correct heading and message", () => {
    renderPage();

    expect(
      screen.getByRole("heading", { name: /payment success/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/you have successfully subscribed/i)
    ).toBeInTheDocument();
  });

  it("shows a Return Home link that points to 'Home'", () => {
    renderPage();

    const link = screen.getByRole("link", { name: /return home/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/");
  });
});
