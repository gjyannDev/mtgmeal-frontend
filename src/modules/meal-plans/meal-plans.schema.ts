import z from "zod";
import {
  MealPlanStatusEnum,
  type ThumbnailImage,
} from "./types/meal-plan.category.types";

const pipedUrlSchema = z.string().trim().pipe(z.string().url());

export const ThumbnailImageSchema = z.object({
  url: pipedUrlSchema,
  originalName: z.string().optional(),
  mimeType: z.string().optional(),
  sizeInKb: z.number().optional(),
});

const FileWithPreviewSchema = z
  .object({
    id: z.string(),
    file: z.instanceof(File),
    preview: z.string().nullable(),
  })
  .passthrough();

export const PricePerBundleSchema = z.object({
  days: z.number().int().min(1, "Days must be at least 1"),
  price: z.number().nonnegative(),
});

export const DayBundleSchema = z.object({
  days: z
    .number()
    .int()
    .min(5, "Days must be at least 5.")
    .max(99, "Maximum 2 digits allowed."),
});

export const MealPlanOptionSchema = z.object({
  label: z.string().min(1, "Label is required"),
  calories: z
    .number()
    .int()
    .nonnegative()
    .min(1, "At least choose one calories option"),
  mealsPerDay: z.number().int().min(1, "Meals per day must be at least 1"),
  pricesPerBundle: z.array(PricePerBundleSchema),
});

export const MealPlanCategorySchema = z.object({
  mealPlanName: z.string().trim().min(1, "Meal Plan Name is Required."),
  status: z.enum(MealPlanStatusEnum),
  description: z.string().min(1, "Description is Required."),
  thumbnailImages: z
    .array(FileWithPreviewSchema)
    .min(1, "Upload at least one thumbnail image."),
  dayBundles: z.array(DayBundleSchema).min(1, "Add atleast one day bundle."),
  options: z.array(MealPlanOptionSchema).min(1, "Add atleast one option."),
});

export const MealPlanSelectionSchema = z.object({
  optionLabel: z.string().min(1, "Please choose a calorie option."),
  days: z.number().int().min(1, "Please choose number of days."),
  deliveryWindow: z.enum(
    ["morning", "night"] as const,
    "Please choose delivery window."
  ),
  deliveryType: z.enum(
    ["local_delivery", "store_pickup"] as const,
    "Please choose delivery type."
  ),
  label: z.string().min(1, "Please choose who is this subscription for?"),
  startDate: z
    .string()
    .min(1, "Please choose a start date.")
    .refine(
      (value) =>
        /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}$/.test(
          value
        ),
      {
        message:
          "Invalid date format. Use Month DD, YYYY (e.g. November 13, 2025).",
      }
    )
    .refine((value) => !isNaN(Date.parse(value)), {
      message: "Please enter a valid date.",
    })
    .refine(
      (value) => {
        const input = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        input.setHours(0, 0, 0, 0);
        return input >= today;
      },
      {
        message: "Start date cannot be in the past.",
      }
    ),
});

export type MealPlanCategoryType = z.infer<typeof MealPlanCategorySchema>;

export type MealPlanCategoryFormValues = z.infer<typeof MealPlanCategorySchema>;

export type CreateMealPlanCategoryDto = Omit<
  MealPlanCategoryFormValues,
  "thumbnailImages" | "dayBundles"
> & {
  thumbnailImages: ThumbnailImage[];
  dayBundles: number[];
};

export interface MealPlanCategoryReturnedData
  extends CreateMealPlanCategoryDto {
  _id: string;
}

export type MealPlanSelectionFormValues = z.infer<
  typeof MealPlanSelectionSchema
>;
