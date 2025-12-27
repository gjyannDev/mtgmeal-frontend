import { buildThumbnailFormData } from "@/lib/file.helper";
import type {
  CreateMealPlanCategoryDto,
  MealPlanCategoryFormValues,
} from "../meal-plans.schema";
import { mealPlanService } from "../services/meal-plans.services";
import type { ThumbnailImage } from "../types/meal-plan.category.types";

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
