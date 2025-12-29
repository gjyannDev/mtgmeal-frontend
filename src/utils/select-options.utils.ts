import type {
  ItemReturnedData,
  MealCategoryReturnedData,
} from "@/modules/inventory/inventory.schema";
import {
  UnitEnum,
  type MealCategoryOption,
  type OptionType,
} from "@/modules/inventory/types/inventory.types";
import type { MealPlanCategoryReturnedData } from "@/modules/meal-plans/meal-plans.schema";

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

export function mapMealCategoryToOptions(
  categories: Array<MealCategoryReturnedData>,
  defaultValue?: string
): MealCategoryOption[] {
  return categories.map((category: MealCategoryReturnedData) => ({
    label: category.name,
    value: category._id,
    default: category._id === defaultValue,
  }));
}

export function mapItemOptions(
  categories: Array<ItemReturnedData>,
  defaultValue?: string
): MealCategoryOption[] {
  return categories.map((item: ItemReturnedData) => ({
    label: item.itemName,
    value: item._id,
    default: item._id === defaultValue,
  }));
}

export function mapMealPlanCategoryToOptions(
  categories?: MealPlanCategoryReturnedData[]
): OptionType[] {
  if (!categories) return [];
  return categories.map((category) => ({
    label: category.mealPlanName,
    value: category._id,
  }));
}
