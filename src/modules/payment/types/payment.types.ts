import type { MealPlanSelection } from "@/modules/meal-plans/types/meal.plan.types";
import type { AddressReturnedData } from "@/modules/user/user.schema";

export type CreateCheckoutSessionParams = {
  mealPlanValue: MealPlanSelection[];
  defaultAddressValue: AddressReturnedData;
  totalDeliveryFee: number;
  userId: string | undefined;
  selectedDeliveryAreaInfo: {
    deliveryFee: number;
    areaName: string;
  };
  customerNotes?: string;
};

export type CheckoutSessionResponse = {
  sessionId: string;
  checkoutUrl: string;
};
