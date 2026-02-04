import { DateTime } from "luxon";
import type { CreateCheckoutSessionParams } from "../types/payment.types";

export const transformCheckoutSessionData = (
  params: CreateCheckoutSessionParams,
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

  const addressData = {
    city: params.defaultAddressValue.city,
    country: params.defaultAddressValue.country,
    line1: params.defaultAddressValue.line1,
    line2: params.defaultAddressValue.line2 || "",
    postal_code: params.defaultAddressValue.postalCode,
    state: params.defaultAddressValue.state || "",
  };

  const startDate = DateTime.fromFormat(
    params.mealPlanValue[0]?.startDate, // e.g. "December 15, 2025"
    "MMMM d, yyyy", // format of your input
    { zone: "Asia/Manila" }, // set Manila timezone
  ).toISODate(); // returns "2025-12-15"

  return {
    billing: {
      address: addressData,
      email: params.defaultAddressValue.email,
      name: params.defaultAddressValue.fullName,
      phone: params.defaultAddressValue.phone,
    },
    lineItems: lineItems,
    metaData: {
      addressId: params.defaultAddressValue._id,
      userId: params.userId,
      mealPlanId: params.mealPlanValue[0]?.mealPlanId,
      mealPlanName: params.mealPlanValue[0]?.mealPlanName,
      unitPrice: params.mealPlanValue[0]?.unitPrice,
      mealsPerDay: params.mealPlanValue[0]?.mealsPerDay,
      calories: params.mealPlanValue[0]?.calories,
      quantity: params.mealPlanValue[0]?.quantity,
      days: params.mealPlanValue[0]?.days,
      deliveryWindow: params.mealPlanValue[0]?.deliveryWindow,
      deliveryType: params.mealPlanValue[0]?.deliveryType,
      label: params.mealPlanValue[0]?.label,
      startDate,
      address: addressData,
      deliveryArea: params.selectedDeliveryAreaInfo.areaName,
      customerNotes: params.customerNotes || "",
      coordinates: params.defaultAddressValue.coordinates
        ? {
            latitude: params.defaultAddressValue.coordinates.latitude,
            longitude: params.defaultAddressValue.coordinates.longitude,
          }
        : null,
    },
  };
};
