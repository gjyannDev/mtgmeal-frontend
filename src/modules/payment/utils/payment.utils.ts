import type { CreateCheckoutSessionParams } from "../types/payment.types";

export const transformCheckoutSessionData = (
  params: CreateCheckoutSessionParams
) => {
  const lineItems = [
    ...params.mealPlanValue.map((meal) => ({
      name: meal.mealPlanName,
      description: `${meal.calories} cal / ${meal.days} days / ${meal.deliveryWindow}`,
      amount: meal.unitPrice * 100,
      currency: "PHP",
      quantity: meal.quantity,
    })),
    {
      name: "Delivery Fee",
      description: "Shipping cost",
      amount: params.totalDeliveryFee * 100,
      currency: "PHP",
      quantity: 1,
    },
  ];

  return {
    billing: {
      address: {
        city: params.defaultAddressValue.city,
        country: params.defaultAddressValue.country,
        line1: params.defaultAddressValue.line1,
        line2: params.defaultAddressValue.line2 || "",
        postal_code: params.defaultAddressValue.postalCode,
        state: params.defaultAddressValue.state || "",
      },
      email: params.defaultAddressValue.email,
      name: params.defaultAddressValue.fullName,
      phone: params.defaultAddressValue.phone,
    },
    lineItems: lineItems,
  };
};
