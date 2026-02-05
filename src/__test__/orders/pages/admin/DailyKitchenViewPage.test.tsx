import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import DailyKitcheViewPage from "@/modules/orders/pages/admin/DailyKitchenViewPage";

vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => async () => ({ values: {}, errors: {} }),
}));

vi.mock("@/utils/date.utils", () => ({
  getCurrentFormattedDate: () => "2026-02-05",
  formatToShortDateLuxon: () => "Feb 5",
}));

vi.mock("@/my-components/date/DateSelectField", () => ({
  DateSelectField: () => <div data-testid="date-select">DateSelect</div>,
}));

vi.mock("@/components/ui/tabs", () => {
  const React = require("react");

  const Tabs = ({ children }: any) => <div>{children}</div>;
  const TabsList = ({ children }: any) => <div>{children}</div>;

  const TabsTrigger = ({ children, value }: any) => (
    <button data-value={value}>{children}</button>
  );

  const TabsContent = ({ children, value }: any) => (
    <div data-testid={`tab-${value}`}>{children}</div>
  );

  return { Tabs, TabsList, TabsTrigger, TabsContent };
});

vi.mock(
  "@/modules/orders/components/tabs/TodayViewTab",
  () => ({ default: () => <div>TodayViewTab</div> })
);

vi.mock(
  "@/modules/delivery/components/tabs/DeliveryBoardTab2",
  () => ({ default: () => <div>DeliveryBoardTab</div> })
);

vi.mock(
  "@/modules/delivery/components/tabs/StorePickUpTab",
  () => ({ default: () => <div>StorePickupTab</div> })
);


describe("DailyKitcheViewPage", () => {
  it("renders kitchen day filter section", () => {
    render(<DailyKitcheViewPage />);

    expect(screen.getByText(/kitchen day/i)).toBeInTheDocument();

    expect(screen.getByTestId("date-select")).toBeInTheDocument();

    expect(
      screen.getByText(/cooking for feb 5/i)
    ).toBeInTheDocument();
  });

  it("renders all tab triggers", () => {
    render(<DailyKitcheViewPage />);

    expect(screen.getByText(/today view/i)).toBeInTheDocument();
    expect(screen.getByText(/delivery board/i)).toBeInTheDocument();
    expect(screen.getByText(/store pickup board/i)).toBeInTheDocument();
  });

  it("displays tab contents ", () => {
    render(<DailyKitcheViewPage />);

    expect(screen.getByText("TodayViewTab")).toBeInTheDocument();
    expect(screen.getByText("DeliveryBoardTab")).toBeInTheDocument();
    expect(screen.getByText("StorePickupTab")).toBeInTheDocument();
  });
});
