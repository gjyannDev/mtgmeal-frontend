import { useMutation } from "@tanstack/react-query";
import { createCheckoutSessionService } from "../services/payment.services";
import type { CreateCheckoutSessionParams } from "../types/payment.types";
import { transformCheckoutSessionData } from "../utils/payment.utils";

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
      }
    },
    onError: (error) => {
      console.error("Failed to create checkout session:", error);
    },
  });
};
