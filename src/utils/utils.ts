import type { StockAlertCategoryKey } from "@/modules/inventory/types/inventory.types";
import type { MealPlanHashInput } from "@/modules/meal-plans/types/meal.plan.types";
import type { AddressSchema } from "@/schema/common.schema";
import type z from "zod";

export type Address = z.infer<typeof AddressSchema>;

export function formatCurrencyAmount(amount: number): string {
  // Assuming amount is in centavos
  const value = amount / 100;
  return value.toLocaleString("en-US");
}

export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
};

export const formatDeliveryType = (type?: string) => {
  switch (type) {
    case "local_delivery":
      return "Local Delivery";
    case "store_pickup":
      return "Store Pickup";
    default:
      return undefined;
  }
};

export function formatAddress(address?: Partial<Address>): string {
  if (!address) return "";

  return [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.postal_code,
    address.country,
  ]
    .filter(Boolean)
    .join(", ");
}

export const formatPeso = (amount: number) => {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
  }).format(amount);
};

// PDF-safe peso formatter: avoids ₱ (U+20B1) which is unsupported by Helvetica
export const formatPesoPDF = (amount: number) => {
  return `PHP ${new Intl.NumberFormat("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
};

export async function generateMealPlanHash(
  input: MealPlanHashInput,
): Promise<string> {
  const { mealPlanName, days, mealPlanStartDate } = input;

  const normalizedDate =
    mealPlanStartDate instanceof Date
      ? mealPlanStartDate.toISOString().split("T")[0]
      : mealPlanStartDate;

  const rawData = [
    mealPlanName.trim().toLowerCase(),
    days.trim().toLowerCase(),
    normalizedDate,
  ].join("|");

  const encoder = new TextEncoder();
  const data = encoder.encode(rawData);

  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));

  return hashArray.map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function generateUUID(): string {
  return crypto.randomUUID();
}

export interface StockRemarkConfig {
  label: string;
  colorClass: string;
}

export const STOCK_REMARK_CONFIG: Record<
  StockAlertCategoryKey,
  StockRemarkConfig
> = {
  OutOfStock: {
    label: "Out of stock",
    colorClass: "bg-red-500",
  },
  LowsStock: {
    label: "Low stock",
    colorClass: "bg-yellow-400",
  },
  ReorderNeeded: {
    label: "Reorder",
    colorClass: "bg-purple-500",
  },
  Critical: {
    label: "Critical",
    colorClass: "bg-orange-500",
  },
  Adequate: {
    label: "Adequate stock",
    colorClass: "bg-green-500",
  },
};
