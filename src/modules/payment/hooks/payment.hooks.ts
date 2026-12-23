import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { createCheckoutSessionService } from "../services/payment.services";
import type { CreateCheckoutSessionParams } from "../types/payment.types";
import { transformCheckoutSessionData } from "../utils/payment.utils";

const CHECKOUT_ERROR_MESSAGE =
  "We couldn't start your payment. Please try again.";

export const useCreateCheckoutSession = () => {
  return useMutation({
    mutationFn: async ({
      mealPlanValue,
      defaultAddressValue,
      totalDeliveryFee,
      userId,
      selectedDeliveryAreaInfo,
      customerNotes,
    }: CreateCheckoutSessionParams) => {
      const payload = transformCheckoutSessionData({
        mealPlanValue,
        defaultAddressValue,
        totalDeliveryFee,
        userId,
        selectedDeliveryAreaInfo,
        customerNotes,
      });

      return createCheckoutSessionService(payload);
    },
    onSuccess: (response) => {
      const checkoutUrl = response?.data?.attributes?.checkout_url;
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        console.error("Checkout URL not found in response:", response);
        toast.error(CHECKOUT_ERROR_MESSAGE);
      }
    },
    onError: (error: Error & { status?: number; errors?: unknown }) => {
      console.error("Failed to create checkout session:", error);
      // Only 400s without field errors carry a message written for customers
      toast.error(
        error.status === 400 && !error.errors && error.message
          ? error.message
          : CHECKOUT_ERROR_MESSAGE,
      );
    },
  });
};
