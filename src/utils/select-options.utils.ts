import { UnitEnum } from "@/modules/inventory/types/inventory.types";

export function mapDeliveryAreasToOptions(
  data?: Array<{ areaName: string; deliveryFee?: number }>
) {
  if (!data) return [];

  return data.map((item) => ({
    value: item.areaName,
    label: item.areaName,
  }));
}

export function mapUnitToOptions(defaultValue?: keyof typeof UnitEnum) {
  return Object.entries(UnitEnum).map(([key, value]) => ({
    label: key,
    value,
    default: key === defaultValue,
  }));
}
