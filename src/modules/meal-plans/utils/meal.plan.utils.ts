import { buildThumbnailFormData } from "@/lib/file.helper";
import type {
  CreateMealPlanCategoryDto,
  MealPlanCategoryFormValues,
  MealPlanCategoryReturnedData,
  WeeklyMenuFormValues,
  WeeklyMenuRawData,
  WeeklyMenuReturnedData,
  WeeklyMenuTableData,
} from "../meal-plans.schema";
import { mealPlanService } from "../services/meal.plan.services";
import type { ThumbnailImage } from "../types/meal.plan.types";
import { addDays, isAfter } from "date-fns";

export async function transformMealPlanCategoryForm(
  values: MealPlanCategoryFormValues,
): Promise<CreateMealPlanCategoryDto> {
  const existingImages: ThumbnailImage[] = [];
  const newImages: typeof values.thumbnailImages = [];

  for (const img of values.thumbnailImages) {
    const isNewUpload = img.file instanceof File && img.file.size > 0;

    if (isNewUpload) {
      newImages.push(img);
    } else {
      // Existing image — either a synthetic empty File (passthrough props) or FileMetadata
      let url = "";
      let originalName: string | undefined;
      let mimeType: string | undefined;
      let sizeInKb: number | undefined;

      if (img.file instanceof File) {
        // Synthetic empty File created by transformMealPlanCategoryToFormValues
        const pass = img as Record<string, unknown>;
        url = (pass.url as string) ?? "";
        originalName = (pass.originalName as string) ?? undefined;
        mimeType = (pass.mimeType as string) ?? undefined;
        sizeInKb = (pass.sizeInKb as number) ?? undefined;
      } else {
        // FileMetadata from useFileUpload (after user interaction)
        const meta = img.file as {
          name: string;
          size: number;
          type: string;
          url: string;
        };
        url = meta.url;
        originalName = meta.name;
        mimeType = meta.type;
        sizeInKb = meta.size ? Math.round(meta.size / 1024) : undefined;
      }

      if (url) {
        existingImages.push({ url, originalName, mimeType, sizeInKb });
      }
    }
  }

  let uploadedThumbnails: ThumbnailImage[] = [];

  if (newImages.length > 0) {
    const formData = buildThumbnailFormData(
      newImages.map((img) => ({
        ...img,
        preview: img.preview ?? undefined,
      })),
    );

    uploadedThumbnails = await mealPlanService.uploadThumbnails(formData);
  }

  const dayBundles = values.dayBundles.map((item) => item.days);

  return {
    mealPlanName: values.mealPlanName.trim(),
    status: values.status,
    description: values.description.trim(),
    dayBundles: dayBundles,
    options: values.options,
    thumbnailImages: [...existingImages, ...uploadedThumbnails],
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
  data: WeeklyMenuRawData[],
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

export const transformMealPlanCategoryToFormValues = (
  data: MealPlanCategoryReturnedData,
): MealPlanCategoryFormValues => {
  return {
    mealPlanName: data.mealPlanName,
    status: data.status as "active" | "inactive",
    description: data.description ?? "",
    thumbnailImages: data.thumbnailImages.map((img, index) => ({
      id: `existing-${index}`,
      file: new File([], img.originalName ?? "thumbnail.jpg"),
      preview: img.url,
      url: img.url,
      originalName: img.originalName,
      mimeType: img.mimeType,
      sizeInKb: img.sizeInKb,
    })),
    dayBundles: data.dayBundles.map((days) => ({ days })),
    options: data.options.map((opt) => ({
      label: opt.label,
      calories: opt.calories,
      mealsPerDay: opt.mealsPerDay,
      pricesPerBundle: opt.pricesPerBundle,
    })),
  };
};

export const transformWeeklyMenuToFormValues = (
  data: WeeklyMenuReturnedData,
): WeeklyMenuFormValues => {
  const mealPlanId =
    typeof data.mealPlanId === "object" &&
    data.mealPlanId !== null &&
    "_id" in data.mealPlanId
      ? (data.mealPlanId as { _id: string })._id
      : String(data.mealPlanId ?? "");

  return {
    mealPlanId,
    weekStart: data.weekStart,
    weekEnd: data.weekEnd,
    status: data.status as "published" | "draft",
    days: data.days.map((day) => ({
      date: day.date,
      slots: day.slots.map((slot) => ({
        slot: slot.slot as "breakfast" | "snack" | "meal1" | "meal2" | "meal3",
        mealId:
          typeof slot.mealId === "object" &&
          slot.mealId !== null &&
          "_id" in slot.mealId
            ? (slot.mealId as { _id: string })._id
            : String(slot.mealId),
      })),
    })),
  };
};
