import type { Item } from "@/modules/inventory/types/inventory.types";
import { UnitEnum } from "@/modules/inventory/types/inventory.types";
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

export const transUpdateformItemFormToItemDTO = async (
  data: ItemFormValues
): Promise<UpdateItemDto> => {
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

export const transCreateformItemFormToItemDTO = async (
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

export const transformCreateMealPlanMealPayloads = (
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

export const transformUpdateMealPlanMealPayloads = (
  data: MealPlanMealFormValues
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

export const transformUpdateMealFormData = async (
  data: MealFormValues
): Promise<UpdateMealDto> => {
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

export const transformMealCategoryTableReturnedData = (
  data: MealCategoryRawData[]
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
  data: MealCategoryFormValues
): Promise<CreateMealCategoryDto> => {
  return Promise.resolve({
    name: data.name,
    description: data.description,
  });
};

export const transformUpdateMealCategoryFormData = async (
  data: MealCategoryFormValues
): Promise<UpdateMealCategoryDto> => {
  return Promise.resolve({
    name: data.name,
    description: data.description,
  });
};

export type UnitValue = (typeof UnitEnum)[keyof typeof UnitEnum];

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

  l: UnitEnum.Liter,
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

export function parseUnit(
  raw: string,
  fallback: UnitValue = UnitEnum.Gram
): UnitValue {
  const key = normalizeKey(raw);
  return NORMALIZE_MAP[key] ?? fallback;
}

export function isUnitValue(value: unknown): value is UnitValue {
  return Object.values(UnitEnum).includes(value as UnitValue);
}

export function ensureUnit(
  value: unknown,
  fallback: UnitValue = UnitEnum.Gram
): UnitValue {
  if (typeof value === "string") return parseUnit(value, fallback);
  return isUnitValue(value) ? value : fallback;
}

export function getUnitOptions(): { label: string; value: UnitValue }[] {
  return Object.values(UnitEnum).map((u) => ({ label: u, value: u }));
}
