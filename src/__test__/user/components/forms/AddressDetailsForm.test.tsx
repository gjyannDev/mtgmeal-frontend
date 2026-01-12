import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddressDetailsForm from "@/modules/user/components/forms/AddressDetailsForm";

/* ------------------------------------------------------------------ */
/* HOISTED MOCKS (Vitest-safe)                                         */
/* ------------------------------------------------------------------ */

const { mutateMock, toastSuccess, toastError } = vi.hoisted(() => ({
  mutateMock: vi.fn(),
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
}));

vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => async () => ({
    values: {},
    errors: {},
  }),
}));

vi.mock("@/components/ui/sheet", () => ({
  SheetContent: ({ children }: any) => <div>{children}</div>,
  SheetHeader: ({ children }: any) => <div>{children}</div>,
  SheetTitle: ({ children }: any) => <h1>{children}</h1>,
  SheetDescription: ({ children }: any) => <p>{children}</p>,
  SheetFooter: ({ children }: any) => <div>{children}</div>,
  SheetClose: ({ children }: any) => <div>{children}</div>,
}));

vi.mock("@/my-components/form/CheckBoxFieldWithDescription", () => ({
  CheckBoxFieldWithDescription: ({ label }: any) => (
    <label>{label}</label>
  ),
}));

vi.mock("@/modules/user/queries/address.queries", () => ({
  useCreateAddress: () => ({
    mutate: mutateMock,
  }),
}));

vi.mock("sonner", () => ({
  toast: {
    success: toastSuccess,
    error: toastError,
  },
}));

/* ------------------------------------------------------------------ */

describe("AddressDetailsForm", () => {
  const onClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders form title and buttons", () => {
    render(<AddressDetailsForm onClose={onClose} />);

    expect(screen.getByText(/add new address/i)).toBeInTheDocument();
    expect(screen.getByTestId("cancel-address-btn")).toBeInTheDocument();
    expect(screen.getByTestId("save-address-btn")).toBeInTheDocument();
  });

  it("submits form and calls createAddress", async () => {
    render(<AddressDetailsForm onClose={onClose} />);

    fireEvent.click(screen.getByTestId("save-address-btn"));

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalledTimes(1);
    });
  });

  it("calls onClose and shows success toast on success", async () => {
    mutateMock.mockImplementation((_data, options) => {
      options.onSuccess();
    });

    render(<AddressDetailsForm onClose={onClose} />);

    fireEvent.click(screen.getByTestId("save-address-btn"));

    await waitFor(() => {
      expect(toastSuccess).toHaveBeenCalled();
      expect(onClose).toHaveBeenCalled();
    });
  });

  it("shows error toast on failure", async () => {
    mutateMock.mockImplementation((_data, options) => {
      options.onError();
    });

    render(<AddressDetailsForm onClose={onClose} />);

    fireEvent.click(screen.getByTestId("save-address-btn"));

    await waitFor(() => {
      expect(toastError).toHaveBeenCalled();
    });
  });
});
