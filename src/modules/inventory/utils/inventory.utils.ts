import { toISODate } from "@/utils/date.utils";
import {
  MealReturnedSchema,
  type CreateItemDto,
  type IngredientValueType,
  type ItemFormValues,
  type ItemRawData,
  type ItemTableData,
  type MealRawData,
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

export const transformMealReturnedData = (data: MealRawData[]) => {
  return data.map((meal) => {
    const mealCategoryId =
      typeof meal.mealCategoryId === "string"
        ? meal.mealCategoryId
        : meal.mealCategoryId?._id?.toString() ?? "";

    const mealCategoryName =
      typeof meal.mealCategoryId === "object"
        ? meal.mealCategoryId?.name
        : undefined;

    return MealReturnedSchema.parse({
      _id: meal._id?.toString(),
      mealCategoryId,
      mealCategoryName,
      mealName: meal.mealName,
      ingredientEntry: meal.ingredientEntry.map((ing: IngredientValueType) => ({
        ingredientId: ing.ingredientId?.toString() ?? "",
        ingredientName: ing.ingredientName,
        quantity: ing.quantity,
        unit: ing.unit,
      })),
      createdAt: toISODate(meal.createdAt),
      updatedAt: meal.updatedAt,
    });
  });
};
