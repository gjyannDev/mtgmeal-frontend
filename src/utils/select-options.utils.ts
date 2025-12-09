export function mapDeliveryAreasToOptions(
  data?: Array<{ areaName: string; deliveryFee?: number }>
) {
  if (!data) return [];

  return data.map((item) => ({
    value: item.areaName,
    label: item.areaName,
  }));
}
