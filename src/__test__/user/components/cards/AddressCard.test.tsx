import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AddressCard from "@/modules/user/components/cards/AddressCard";

const mockAddress = {
  id: "addr-1",
  fullName: "Juan Dela Cruz",
  phone: "09171234567",
  line1: "123 Main St",
  line2: "",
  city: "Quezon City",
  state: "Metro Manila",
  postalCode: "1100",
  country: "PH",
  isDefault: true,
};

describe("AddressCard", () => {
  it("renders full address information", () => {
    render(<AddressCard address={mockAddress} />);

    expect(
      screen.getByText("Juan Dela Cruz")
    ).toBeInTheDocument();

    expect(
      screen.getByText("09171234567")
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "123 Main St Quezon City, Metro Manila 1100 PH"
      )
    ).toBeInTheDocument();
  });

  it("shows Default badge when address is default", () => {
    render(<AddressCard address={mockAddress} />);

    expect(
      screen.getByText("Default")
    ).toBeInTheDocument();
  });

  it("does not render Default badge when address is not default", () => {
    render(
      <AddressCard
        address={{ ...mockAddress, isDefault: false }}
      />
    );

    expect(
      screen.queryByText("Default")
    ).not.toBeInTheDocument();
  });
});
