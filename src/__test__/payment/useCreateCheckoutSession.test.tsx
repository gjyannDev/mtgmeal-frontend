import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCreateCheckoutSession } from "@/modules/payment/hooks/payment.hooks";
import { createCheckoutSessionService } from "@/modules/payment/services/payment.services";

vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));
vi.mock("@/modules/payment/services/payment.services", () => ({
  createCheckoutSessionService: vi.fn(),
}));
vi.mock("@/modules/payment/utils/payment.utils", () => ({
  transformCheckoutSessionData: vi.fn(() => ({})),
}));

const GENERIC_MESSAGE = "We couldn't start your payment. Please try again.";

describe("useCreateCheckoutSession errors", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it.each([
    [
      "shows the reason when the server rejects the order",
      { status: 400, message: "The price has changed." },
      "The price has changed.",
    ],
    [
      "hides raw validation errors",
      { status: 400, message: "[{...}]", errors: [{ path: "x" }] },
      GENERIC_MESSAGE,
    ],
    ["hides server errors", { status: 500, message: "boom" }, GENERIC_MESSAGE],
  ])("%s", async (_name, error, expected) => {
    vi.mocked(createCheckoutSessionService).mockRejectedValue(error);
    const client = new QueryClient();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => useCreateCheckoutSession(), {
      wrapper,
    });

    act(() => result.current.mutate({} as never));

    await waitFor(() => expect(toast.error).toHaveBeenCalledWith(expected));
  });
});
