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
