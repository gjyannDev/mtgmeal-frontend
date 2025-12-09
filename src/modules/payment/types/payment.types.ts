import type { MealPlanSelection } from "@/modules/meal-plans/types/meal-plan.category.types";
import type { AddressFormValues } from "@/modules/user/user.schema";

export type CreateCheckoutSessionParams = {
  mealPlanValue: MealPlanSelection[];
  defaultAddressValue: AddressFormValues;
  totalDeliveryFee: number;
  userId: string | undefined;
  selectedDeliveryAreaInfo: {
    deliveryFee: number;
    areaName: string;
  }
};

export type CheckoutSessionResponse = {
  sessionId: string;
  checkoutUrl: string;
};
