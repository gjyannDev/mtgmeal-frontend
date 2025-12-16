import type { CreateItemDto, ItemFormValues } from "../inventory.schema";

export const transformItemForm = async (
  data: ItemFormValues
): Promise<CreateItemDto> => {
  return Promise.resolve({
    itemName: data.itemName,
    sku: data.sku,
    unit: data.unit,
    itemCategory: data.itemCategory,
    itemNotes: data.itemNotes,
    currentStock: data.currentStock,
    reorderLevel: data.reorderLevel,
    unitCost: data.unitCost,
  });
};
