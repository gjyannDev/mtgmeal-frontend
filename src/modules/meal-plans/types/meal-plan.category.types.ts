import type { MealPlanCategoryReturnedData } from "../meal-plans.schema";

export const MealPlanStatusEnum = {
  Active: "active",
  Inactive: "inactive",
} as const;

export type MealPlanStatus =
  | typeof MealPlanStatusEnum.Active
  | typeof MealPlanStatusEnum.Inactive;

export interface ThumbnailImage {
  url: string;
  originalName?: string;
  mimeType?: string;
  sizeInKb?: number;
}

export interface DayBundles {
  days: number[];
}

export interface PricePerBundle {
  days: number;
  price: number;
}

export interface MealPlanOption {
  label: string;
  calories: number;
  mealsPerDay: number;
  pricesPerBundle: PricePerBundle[];
}

export interface MealPlanCategory extends Document {
  mealPlanName: string;
  status: MealPlanStatus;
  description?: string;
  thumbnailImages: ThumbnailImage[];
  dayBundles: number[];
  options: MealPlanOption[];
  createdAt: Date;
  updatedAt: Date;
}

export interface MealPlanCategorySheetParams {
  onClose: () => void;
}

export interface MealPlanCategoryCardProps {
  planData: MealPlanCategoryReturnedData;
}
