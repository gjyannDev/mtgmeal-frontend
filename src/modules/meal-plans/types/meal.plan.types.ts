import type { AddressReturnedData } from "@/modules/user/user.schema";
import type {
  MealPlanCategoryFormValues,
  MealPlanCategoryReturnedData,
  MealPlanSelectionFormValues,
  UpdateWeeklyMenuDto,
  WeeklyMenuFormValues,
  WeeklyMenuTableData,
} from "../meal-plans.schema";

export const MealPlanStatusEnum = {
  Active: "active",
  Inactive: "inactive",
} as const;

export type MealPlanStatus =
  | typeof MealPlanStatusEnum.Active
  | typeof MealPlanStatusEnum.Inactive;

export type ThumbnailImage = {
  url: string;
  originalName?: string;
  mimeType?: string;
  sizeInKb?: number;
};

export type DayBundles = {
  days: number[];
};

export type PricePerBundle = {
  days: number;
  price: number;
};

export type MealPlanOption = {
  label: string;
  calories: number;
  mealsPerDay: number;
  pricesPerBundle: PricePerBundle[];
};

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

export type MealPlanCategorySheetParams = {
  mode?: "create" | "update";
  initialData?: MealPlanCategoryReturnedData;
  onClose: () => void;
};

export type MealPlanCategoryCardProps = {
  planData: MealPlanCategoryReturnedData;
};

export type ProductGalleryImageParams = {
  images: ThumbnailImage[];
};

export type MealPlanSelection = MealPlanSelectionFormValues & {
  mealPlanId: string;
  mealPlanName: string;
  unitPrice: number;
  mealsPerDay: number;
  calories: number;
  imageUrl: string;
  quantity: number;
};

export const WeeklyMenuStatus = {
  Published: "published",
  Draft: "draft",
} as const;

export const MenuSlots = {
  Breakfast: "breakfast",
  Snack: "snack",
  MealOne: "meal1",
  MealTwo: "meal2",
  MealThree: "meal3",
} as const;

export type WeeklyMenuCardProps = {
  date: string;
  dayIndex: number;
};

export type EditAddWeeklyMenuProps = {
  dayIndex: number;
  mode: string;
  onDone: () => void;
  onCancel: () => void;
};

export type WeeklyMenuTableFilterValue = {
  pageIndex: number;
  pageSize: number;
};

export type WeeklyMenuDropDownProps = {
  weeklyMenu: WeeklyMenuTableData;
};

export type WeeklyMenuFormProps = {
  mode: "create" | "update";
  initialData?: WeeklyMenuFormValues;
  onSubmit: (data: WeeklyMenuFormValues) => void;
};

export interface MealPlanHashInput {
  mealPlanName: string;
  days: string;
  mealPlanStartDate: string | Date;
}

export type UpdateMealPlanCategoryMutationParams = {
  id: string;
  values: MealPlanCategoryFormValues;
};

export type UpdateWeeklyMenuMutationParams = {
  id: string;
  data: UpdateWeeklyMenuDto;
};

export type AddressDetailsParams = {
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: AddressReturnedData;
  open?: boolean;
};
