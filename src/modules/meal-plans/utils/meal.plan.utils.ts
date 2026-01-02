import { buildThumbnailFormData } from "@/lib/file.helper";
import type {
  CreateMealPlanCategoryDto,
  MealPlanCategoryFormValues,
  WeeklyMenuRawData,
  WeeklyMenuTableData,
} from "../meal-plans.schema";
import { mealPlanService } from "../services/meal.plan.services";
import type { ThumbnailImage } from "../types/meal.plan.types";
import { addDays, isAfter } from "date-fns";

export async function transformMealPlanCategoryForm(
  values: MealPlanCategoryFormValues
): Promise<CreateMealPlanCategoryDto> {
  const formData = buildThumbnailFormData(
    values.thumbnailImages.map((img) => ({
      ...img,
      preview: img.preview ?? undefined,
    }))
  );

  const uploadedThumbnails: ThumbnailImage[] =
    await mealPlanService.uploadThumbnails(formData);

  const dayBundles = values.dayBundles.map((item) => item.days);

  return {
    mealPlanName: values.mealPlanName.trim(),
    status: values.status,
    description: values.description.trim(),
    dayBundles: dayBundles,
    options: values.options,
    thumbnailImages: uploadedThumbnails,
  };
}

export function generateWeekDays(start: string, end: string) {
  const convertStart = new Date(start);
  const convertEnd = new Date(end);

  const days = [];
  let current = convertStart;

  while (!isAfter(current, convertEnd)) {
    if (days.length < 5) {
      days.push({
        date: current,
        slots: [],
      });
    }
    current = addDays(current, 1);
  }

  return days;
}

export const getMonday = (base: Date) => {
  const d = new Date(base);
  const day = d.getDay(); // Sun=0..Sat=6
  const diffToMonday = (day + 6) % 7; // 0 if Monday
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - diffToMonday);
  return d;
};

export const transFormWeeklyMenuTableData = (
  data: WeeklyMenuRawData[]
): WeeklyMenuTableData[] => {
  return data.map((item) => {
    // According to schema, mealPlanId is an object with _id and mealPlanName
    let mealPlanName = "";
    if (
      item.mealPlanId &&
      typeof item.mealPlanId === "object" &&
      "mealPlanName" in item.mealPlanId &&
      typeof (item.mealPlanId as { mealPlanName?: string }).mealPlanName ===
        "string"
    ) {
      mealPlanName =
        (item.mealPlanId as { mealPlanName?: string }).mealPlanName || "";
    }
    return {
      _id: item._id?.toString() ?? "",
      mealPlanId: item.mealPlanId,
      weekStart: item.weekStart,
      weekEnd: item.weekEnd,
      days: item.days,
      status: item.status,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      mealPlanName,
    };
  });
};
