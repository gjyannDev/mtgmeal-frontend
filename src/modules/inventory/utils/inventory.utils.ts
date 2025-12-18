import type {
  CreateItemDto,
  ItemFormValues,
  ItemRawData,
  ItemTableData,
} from "../inventory.schema";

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

export const transformItemTableData = (
  data: ItemRawData[]
): ItemTableData[] => {
  return data.map((item) => ({
    _id: item._id?.toString() ?? "",
    sku: item.sku,
    itemName: item.itemName,
    unit: item.unit,
    itemCategory: item.itemCategory,
    itemNotes: item.itemNotes,
    currentStock: item.currentStock,
    reorderLevel: item.reorderLevel,
    unitCost: item.unitCost,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  }));
};
