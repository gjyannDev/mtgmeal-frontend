import { buildThumbnailFormData } from "@/lib/file.helper";
import type {
  CreateMealPlanCategoryDto,
  MealPlanCategoryFormValues,
} from "../meal-plans.schema";
import { mealPlanService } from "../services/meal-plans.services";
import type { ThumbnailImage } from "../types/meal-plan.category.types";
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
    days.push({
      date: current,
      slots: [],
    });
    current = addDays(current, 1);
  }

  return days;
}
