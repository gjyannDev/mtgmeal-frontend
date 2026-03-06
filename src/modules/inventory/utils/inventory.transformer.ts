import type { Item } from "@/modules/inventory/types/inventory.types";
import { toISODate } from "@/utils/date.utils";
import {
  MealReturnedSchema,
  type CreateItemDto,
  type CreateMealCategoryDto,
  type CreateMealDto,
  type CreateMealPlanMealDto,
  type IngredientValueType,
  type ItemFormValues,
  type ItemRawData,
  type ItemReturnedData,
  type ItemTableData,
  type MealCategoryFormValues,
  type MealCategoryRawData,
  type MealCategoryTableData,
  type MealFormValues,
  type MealPlanMealFormValues,
  type MealRawData,
  type UpdateItemDto,
  type UpdateMealCategoryDto,
  type UpdateMealDto,
  type UpdateMealPlanMealDto,
} from "../inventory.schema";

export const transUpdateItemFormToItemDTO = async (
  data: ItemFormValues,
): Promise<UpdateItemDto> => {
  return Promise.resolve({
    itemName: data.itemName,
    sku: data.sku,
    unit: data.unit,
    itemUnit: data.itemUnit,
    itemCategory: data.itemCategory,
    itemNotes: data.itemNotes,
    currentStock: data.currentStock,
    reorderLevel: data.reorderLevel,
    expirationDate: data.expirationDate,
    unitCost: data.unitCost,
  });
};

export const transCreateformItemFormToItemDTO = async (
  data: ItemFormValues,
): Promise<CreateItemDto> => {
  return Promise.resolve({
    itemName: data.itemName,
    sku: data.sku,
    unit: data.unit,
    itemUnit: data.itemUnit,
    itemCategory: data.itemCategory,
    itemNotes: data.itemNotes,
    currentStock: data.currentStock,
    reorderLevel: data.reorderLevel,
    expirationDate: data.expirationDate,
    unitCost: data.unitCost,
  });
};

export const transformItemTableData = (
  data: ItemRawData[],
): ItemTableData[] => {
  return data.map((item) => ({
    _id: item._id?.toString() ?? "",
    sku: item.sku,
    itemName: item.itemName,
    unit: item.unit,
    itemUnit: item.itemUnit,
    itemCategory: item.itemCategory,
    itemNotes: item.itemNotes,
    currentStock: item.currentStock,
    reorderLevel: item.reorderLevel,
    stockStatus: item.stockStatus,
    expirationDate: item.expirationDate,
    unitCost: item.unitCost,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  }));
};

export const transformMealTableReturnedData = (data: MealRawData[]) => {
  return data.flatMap((meal) => {
    const mealCategoryId =
      typeof meal.mealCategoryId === "string"
        ? meal.mealCategoryId
        : (meal.mealCategoryId?._id?.toString() ?? "");

    const mealCategoryName =
      typeof meal.mealCategoryId === "object"
        ? meal.mealCategoryId?.name
        : undefined;

    const candidate = {
      _id: meal._id?.toString(),
      mealCategoryId,
      mealCategoryName,
      mealName: meal.mealName,
      ingredientEntry: Array.isArray(meal.ingredientEntry)
        ? meal.ingredientEntry.map((ing: IngredientValueType) => ({
            ingredientId: ing.ingredientId?.toString() ?? "",
            quantity: ing.quantity,
            unit: ing.unit,
          }))
        : [],
      allergenTags: Array.isArray(meal.allergenTags) ? meal.allergenTags : [],
      createdAt: toISODate(meal.createdAt),
      updatedAt: toISODate(meal.updatedAt),
    };

    const parsed = MealReturnedSchema.safeParse(candidate);
    if (!parsed.success) {
      console.warn("Skipping invalid meal row:", {
        id: meal._id,
        issues: parsed.error.issues,
      });
      return []; // skip invalid row
    }
    return [parsed.data];
  });
};

export const transformCreateMealPlanMealPayloads = (
  data: MealPlanMealFormValues,
): CreateMealPlanMealDto[] => {
  const { mealId, entries } = data;

  return entries
    .filter((e) => !!e.mealPlanCategoryId)
    .map((e) => ({
      mealPlanId: e.mealPlanCategoryId,
      mealId,
      nutritional: {
        calories: e.calories,
        protein: e.protein,
        carbs: e.carbs,
        fats: e.fats,
      },
    }));
};

export const transformUpdateMealPlanMealPayloads = (
  data: MealPlanMealFormValues,
): UpdateMealPlanMealDto => {
  const { mealId, entries } = data;

  const e = entries.find((entry) => !!entry.mealPlanCategoryId);
  if (!e) {
    throw new Error("No mealPlanCategoryId provided for update payload.");
  }

  return {
    mealPlanId: e.mealPlanCategoryId,
    mealId,
    nutritional: {
      calories: e.calories,
      protein: e.protein,
      carbs: e.carbs,
      fats: e.fats,
    },
  };
};

export const transformCreateMealFormData = async (
  data: MealFormValues,
): Promise<CreateMealDto> => {
  const ingredientEntry = data.ingredientEntry.map((ing) => ({
    ingredientId: ing.ingredientId,
    quantity: ing.quantity,
    unit: ing.unit,
  }));

  return Promise.resolve({
    mealCategoryId: data.mealCategoryId,
    mealName: data.mealName,
    ingredientEntry,
    allergenTags: data.allergenTags,
  });
};

export const transformUpdateMealFormData = async (
  data: MealFormValues,
): Promise<UpdateMealDto> => {
  const ingredientEntry = data.ingredientEntry.map((ing) => ({
    ingredientId: ing.ingredientId,
    quantity: ing.quantity,
    unit: ing.unit,
  }));

  return Promise.resolve({
    mealCategoryId: data.mealCategoryId,
    mealName: data.mealName,
    ingredientEntry,
    allergenTags: data.allergenTags,
  });
};

export const transformItemReturnedToItem = (data: ItemReturnedData): Item => {
  return {
    _id: data._id,
    itemName: data.itemName,
    unit: data.unit,
    itemCategory: data.itemCategory ?? "",
    reorderLevel: data.reorderLevel ?? 0,
    currentStock: data.currentStock,
  };
};

export const transformMealCategoryTableReturnedData = (
  data: MealCategoryRawData[],
): MealCategoryTableData[] => {
  return data.map((cat) => ({
    _id: cat._id?.toString() ?? "",
    name: cat.name ?? "",
    description: cat.description ?? "",
    createdAt: toISODate(cat.createdAt),
    updatedAt: toISODate(cat.updatedAt),
  }));
};

export const transformCreateMealCategoryFormData = async (
  data: MealCategoryFormValues,
): Promise<CreateMealCategoryDto> => {
  return Promise.resolve({
    name: data.name,
    description: data.description,
  });
};

export const transformUpdateMealCategoryFormData = async (
  data: MealCategoryFormValues,
): Promise<UpdateMealCategoryDto> => {
  return Promise.resolve({
    name: data.name,
    description: data.description,
  });
};
