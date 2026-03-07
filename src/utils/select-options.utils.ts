import type { RiderOptionsReturnedData } from "@/modules/delivery/types/delivery-board.types";
import type {
  ItemReturnedData,
  MealCategoryReturnedData,
  MealOptionsReturnedData,
} from "@/modules/inventory/inventory.schema";
import {
  ItemCategoryEnum,
  ItemPackagingEnum,
  UnitEnum,
  type ItemOption,
  type OptionType,
  type SelectOption,
} from "@/modules/inventory/types/inventory.types";
import type { MealPlanCategoryReturnedData } from "@/modules/meal-plans/meal-plans.schema";
import {
  NotificationCategory,
  NotificationPriority,
  NotificationStatus,
} from "@/modules/notifications/types/notification.types";
import { PeriodFilter } from "@/modules/sales/types/sales.types";

export function mapDeliveryAreasToOptions(
  data?: Array<{ areaName: string; deliveryFee?: number }>,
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

export function mapItemPackagingToOptions() {
  const labels: Record<string, string> = {
    Sack: "Sack",
    Box: "Box",
    Tray: "Tray",
    Pack: "Pack",
    Bottle: "Bottle",
    Can: "Can",
  };
  return Object.entries(ItemPackagingEnum).map(([key, value]) => ({
    label: labels[key] ?? key,
    value,
  }));
}

export function mapItemCategoryToOptions() {
  const labels: Record<string, string> = {
    Meat: "Meat",
    Vegetables: "Vegetables",
    Fruits: "Fruits",
    Dairy: "Dairy",
    DryGoods: "Dry Goods",
    Spices: "Spices",
    Beverages: "Beverages",
    Condiments: "Condiments",
    FrozenGoods: "Frozen Goods",
    Packaging: "Packaging",
  };
  return Object.entries(ItemCategoryEnum).map(([key, value]) => ({
    label: labels[key] ?? key,
    value,
  }));
}

export function mapMealCategoryToOptions(
  categories: Array<MealCategoryReturnedData>,
  defaultValue?: string,
): SelectOption[] {
  return categories.map((category: MealCategoryReturnedData) => ({
    label: category.name,
    value: category._id,
    default: category._id === defaultValue,
  }));
}

export function mapItemOptions(
  categories: Array<ItemReturnedData>,
  defaultValue?: string,
): ItemOption[] {
  return categories.map((item: ItemReturnedData) => ({
    label: item.itemName,
    value: item._id,
    unit: item.unit,
    default: item._id === defaultValue,
  }));
}

export function mapMealPlanCategoryToOptions(
  categories?: MealPlanCategoryReturnedData[],
): OptionType[] {
  if (!categories) return [];
  return categories.map((category) => ({
    label: category.mealPlanName,
    value: category._id,
  }));
}

export function mapMealPlanNameToOptions(
  categories?: MealPlanCategoryReturnedData[],
): OptionType[] {
  if (!categories) return [];
  return categories.map((category) => ({
    label: category.mealPlanName,
    value: category.mealPlanName,
  }));
}

export function mapMealOptions(
  categories: Array<MealOptionsReturnedData>,
  defaultValue?: string,
): SelectOption[] {
  return categories.map((item: MealOptionsReturnedData) => ({
    label: item.mealName,
    value: item._id,
    default: item._id === defaultValue,
  }));
}

export const notificationStatusOptions = Object.entries(NotificationStatus).map(
  ([key, value]) => ({
    value,
    label: key,
  }),
);

export const notificationCategoryOptions = Object.entries(
  NotificationCategory,
).map(([key, value]) => ({
  value,
  label: key,
}));

export const notificationPriorityOptions = Object.entries(
  NotificationPriority,
).map(([key, value]) => ({
  value,
  label: key,
}));

export const generatePageSizeOptions = (
  min: number,
  max: number,
  step: number,
) => {
  const options = [];
  for (let size = min; size <= max; size += step) {
    options.push({
      value: size.toString(),
      label: size.toString(),
    });
  }
  return options;
};

export function mapRidersToOptions(
  riders?: RiderOptionsReturnedData[],
): SelectOption[] {
  if (!riders) return [];

  return riders
    .map((rider) => {
      const value =
        typeof rider.userId === "string" ? rider.userId : rider.userId?._id;

      if (!value) return null;

      return {
        value,
        label: rider.riderName,
      } as SelectOption;
    })
    .filter(Boolean) as SelectOption[];
}

export const reportDurationOptions = Object.entries(PeriodFilter).map(
  ([key, value]) => ({
    value,
    label: key,
  }),
);
