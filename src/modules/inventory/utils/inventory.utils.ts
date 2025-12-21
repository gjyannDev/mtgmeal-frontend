import type { Item } from "@/modules/inventory/types/inventory.types";
import { UnitEnum } from "@/modules/inventory/types/inventory.types";
import { toISODate } from "@/utils/date.utils";
import {
  MealReturnedSchema,
  type CreateItemDto,
  type CreateMealDto,
  type CreateMealPlanMealDto,
  type IngredientValueType,
  type ItemFormValues,
  type ItemRawData,
  type ItemReturnedData,
  type ItemTableData,
  type MealFormValues,
  type MealPlanMealFormValues,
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

export const transformMealTableReturnedData = (data: MealRawData[]) => {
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

export const transformMealPlanMealPayloads = (
  data: MealPlanMealFormValues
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

export const transformMealFormData = async (
  data: MealFormValues
): Promise<CreateMealDto> => {
  const ingredientEntry = data.ingredientEntry.map((ing) => ({
    ingredientId: ing.ingredientId,
    ingredientName: ing.ingredientName,
    quantity: ing.quantity,
    unit: ing.unit,
  }));

  return Promise.resolve({
    mealCategoryId: data.mealCategoryId,
    mealName: data.mealName,
    ingredientEntry,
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

// Strict union of allowed unit values (kg|g|pc|pcs|mg|lb|oz|L|gl|ml)
export type UnitValue = (typeof UnitEnum)[keyof typeof UnitEnum];

// Maps various user/raw inputs to canonical UnitEnum values
const NORMALIZE_MAP: Record<string, UnitValue> = {
  kg: UnitEnum.Kilogram,
  kilogram: UnitEnum.Kilogram,

  g: UnitEnum.Gram,
  gram: UnitEnum.Gram,

  pc: UnitEnum.Piece,
  piece: UnitEnum.Piece,

  pcs: UnitEnum.Pieces,
  pieces: UnitEnum.Pieces,

  mg: UnitEnum.Miligram,
  miligram: UnitEnum.Miligram,
  milligram: UnitEnum.Miligram,

  lb: UnitEnum.Pound,
  pound: UnitEnum.Pound,

  oz: UnitEnum.Ounce,
  ounce: UnitEnum.Ounce,

  l: UnitEnum.Liter, // note: canonical value is uppercase "L"
  liter: UnitEnum.Liter,

  gl: UnitEnum.Gallon,
  gallon: UnitEnum.Gallon,

  ml: UnitEnum.Milimiter,
  mililiter: UnitEnum.Milimiter,
  milliliter: UnitEnum.Milimiter,
};

function normalizeKey(input: string): string {
  return input.trim().toLowerCase();
}

// Parses any input string into a valid UnitValue, or fallback
export function parseUnit(
  raw: string,
  fallback: UnitValue = UnitEnum.Gram
): UnitValue {
  const key = normalizeKey(raw);
  return NORMALIZE_MAP[key] ?? fallback;
}

// Type guard to check if a value is a valid UnitValue
export function isUnitValue(value: unknown): value is UnitValue {
  return Object.values(UnitEnum).includes(value as UnitValue);
}

// Ensures the returned value is a valid UnitValue (string or already a UnitValue)
export function ensureUnit(
  value: unknown,
  fallback: UnitValue = UnitEnum.Gram
): UnitValue {
  if (typeof value === "string") return parseUnit(value, fallback);
  return isUnitValue(value) ? value : fallback;
}

// Optional: unit options for selects
export function getUnitOptions(): { label: string; value: UnitValue }[] {
  return Object.values(UnitEnum).map((u) => ({ label: u, value: u }));
}
