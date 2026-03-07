import z from "zod";
import {
  MealPlanStatusEnum,
  MenuSlots,
  WeeklyMenuStatus,
} from "./types/meal.plan.types";
import { DateSchema, ObjectIdStringSchema } from "@/schema/common.schema";

const pipedUrlSchema = z.string().trim().pipe(z.string().url());

export const ThumbnailImageSchema = z.object({
  url: pipedUrlSchema,
  originalName: z.string().optional(),
  mimeType: z.string().optional(),
  sizeInKb: z.number().optional(),
});

const FileMetadataSchema = z.object({
  name: z.string(),
  size: z.number(),
  type: z.string(),
  url: z.string(),
  id: z.string(),
});

const FileWithPreviewSchema = z
  .object({
    id: z.string(),
    file: z.union([z.instanceof(File), FileMetadataSchema]),
    preview: z.string().nullable(),
  })
  .passthrough();

export const PricePerBundleSchema = z.object({
  days: z.number().int().min(1, "Days must be at least 1"),
  price: z.number().nonnegative(),
});

export const DayBundleFormSchema = z.object({
  days: z
    .number()
    .int()
    .min(5, "Days must be at least 5.")
    .max(99, "Maximum 2 digits allowed."),
});

const DayBundleValueSchema = z
  .number()
  .int()
  .min(1, "Minimum is 1")
  .max(99, "Maximum 2 digits allowed.");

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

// Form schema (uses File objects for uploads)
export const MealPlanCategoryFormSchema = z.object({
  mealPlanName: z.string().trim().min(1, "Meal Plan Name is Required."),
  status: z.enum(MealPlanStatusEnum),
  description: z.string().min(1, "Description is Required."),
  thumbnailImages: z
    .array(FileWithPreviewSchema)
    .min(1, "Upload at least one thumbnail image."),
  dayBundles: z
    .array(DayBundleFormSchema)
    .min(1, "Add atleast one day bundle."),
  options: z.array(MealPlanOptionSchema).min(1, "Add atleast one option."),
});

// API schema (matches backend payload/response)
export const MealPlanCategoryApiSchema = z.object({
  mealPlanName: z.string().trim().min(1, "Meal Plan Name is Required."),
  status: z.enum(MealPlanStatusEnum),
  description: z.string().min(1, "Description is Required."),
  thumbnailImages: z.array(ThumbnailImageSchema),
  dayBundles: z.array(DayBundleValueSchema),
  options: z.array(MealPlanOptionSchema),
});

// Preserve existing imports name for the form
export const MealPlanCategorySchema = MealPlanCategoryFormSchema;

export const UpdateMealPlanCategoryDtoSchema =
  MealPlanCategoryApiSchema.partial();

export const MealPlanCategoryReturnedDataSchema =
  MealPlanCategoryApiSchema.extend({
    _id: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
  });

export const PaginatedMealPlanCategorySchema = z.object({
  rows: z.array(MealPlanCategoryReturnedDataSchema),
  totalCount: z.number(),
});

export const MealPlanCategoryOptionsSchema =
  MealPlanCategoryReturnedDataSchema.pick({
    _id: true,
    mealPlanName: true,
    createdAt: true,
  });

export type MealPlanCategoryOptionsReturnedData = z.infer<
  typeof MealPlanCategoryOptionsSchema
>;

export type MealPlanCategoryReturnedData = z.infer<
  typeof MealPlanCategoryReturnedDataSchema
>;
export type UpdateMealPlanCategoryDto = z.output<
  typeof UpdateMealPlanCategoryDtoSchema
>;
export type MealPlanCategoryTableData = z.infer<
  typeof MealPlanCategoryReturnedDataSchema
>;
export type MealPlanCategoryRawData = z.infer<
  typeof MealPlanCategoryReturnedDataSchema
>;
export type PaginatedMealPlanCategoryTableResponse = z.infer<
  typeof PaginatedMealPlanCategorySchema
>;

export type MealPlanCategoryType = z.infer<typeof MealPlanCategoryApiSchema>;
export type MealPlanCategoryFormValues = z.infer<
  typeof MealPlanCategoryFormSchema
>;
export type CreateMealPlanCategoryDto = z.infer<
  typeof MealPlanCategoryApiSchema
>;

// Meal Plan Selection Schema stays unchanged below…
export const MealPlanSelectionSchema = z.object({
  optionLabel: z.string().min(1, "Please choose a calorie option."),
  days: z.number().int().min(1, "Please choose number of days."),
  deliveryWindow: z.enum(
    ["AM", "PM"] as const,
    "Please choose delivery window.",
  ),
  deliveryType: z.enum(
    ["local_delivery", "store_pickup"] as const,
    "Please choose delivery type.",
  ),
  label: z.string().min(1, "Please choose who is this subscription for?"),
  startDate: z
    .string()
    .min(1, "Please choose a start date.")
    .refine(
      (value) =>
        /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}$/.test(
          value,
        ),
      {
        message:
          "Invalid date format. Use Month DD, YYYY (e.g. November 13, 2025).",
      },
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
      },
    ),
});

export type MealPlanSelectionFormValues = z.infer<
  typeof MealPlanSelectionSchema
>;

//Weekly Menu Zod Schema
export const WeeklyMenuSlotSchema = z.object({
  slot: z.enum([
    MenuSlots.Breakfast,
    MenuSlots.Snack,
    MenuSlots.MealOne,
    MenuSlots.MealTwo,
    MenuSlots.MealThree,
  ]),
  mealId: ObjectIdStringSchema,
});

export const WeeklyMenuDaySchema = z.object({
  date: DateSchema,
  slots: z.array(WeeklyMenuSlotSchema).default([]),
});

export const WeeklyMenuSchema = z.object({
  mealPlanId: ObjectIdStringSchema,
  weekStart: DateSchema,
  weekEnd: DateSchema,
  status: z.enum([WeeklyMenuStatus.Published, WeeklyMenuStatus.Draft]),
  days: z
    .array(WeeklyMenuDaySchema)
    .length(5, "Weekly menu must have 5 weekdays (Mon-Fri)."),
});

export const CreateWeeklyMenuDtoSchema = WeeklyMenuSchema;
export const UpdateWeeklyMenuDtoSchema = WeeklyMenuSchema.partial();
export const WeeklyMenuReturnedSchema = WeeklyMenuSchema.extend({
  _id: z.string(),
  mealPlanId: {
    _id: z.string(),
    mealPlanName: z.string(),
  },
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const WeeklyMenuReturnedTableSchema = WeeklyMenuReturnedSchema.extend({
  mealPlanName: z.string(),
});

export const PaginatedWeeklyMenuSchema = z.object({
  rows: z.array(WeeklyMenuReturnedSchema),
  totalCount: z.number(),
});
export type WeeklyMenuFormValues = z.input<typeof WeeklyMenuSchema>;
export type CreateWeeklyMenuDto = z.output<typeof CreateWeeklyMenuDtoSchema>;
export type UpdateWeeklyMenuDto = z.output<typeof UpdateWeeklyMenuDtoSchema>;
export type WeeklyMenuReturnedData = z.infer<typeof WeeklyMenuReturnedSchema>;
export type WeeklyMenuRawData = z.infer<typeof WeeklyMenuReturnedSchema>;
export type WeeklyMenuTableData = z.infer<typeof WeeklyMenuReturnedTableSchema>;
export type PaginatedWeeklyMenuResponse = z.infer<
  typeof PaginatedWeeklyMenuSchema
>;

// Populated slot schema (when mealId is populated with mealName)
export const PopulatedIngredientSchema = z.object({
  ingredientId: z.object({
    _id: z.string(),
    itemName: z.string(),
    unit: z.string(),
  }),
  quantity: z.number(),
  unit: z.string(),
});

export const WeeklyMenuPopulatedSlotSchema = z.object({
  slot: z.enum([
    MenuSlots.Breakfast,
    MenuSlots.Snack,
    MenuSlots.MealOne,
    MenuSlots.MealTwo,
    MenuSlots.MealThree,
  ]),
  mealId: z.object({
    _id: z.string(),
    mealName: z.string(),
    ingredientEntry: z.array(PopulatedIngredientSchema).default([]),
  }),
});

export const WeeklyMenuPopulatedDaySchema = z.object({
  date: DateSchema,
  slots: z.array(WeeklyMenuPopulatedSlotSchema).default([]),
});

export type WeeklyMenuPopulatedSlot = z.infer<
  typeof WeeklyMenuPopulatedSlotSchema
>;
export type WeeklyMenuPopulatedDay = z.infer<
  typeof WeeklyMenuPopulatedDaySchema
>;

export interface WeeklyMenuDetailData {
  _id: string;
  mealPlanId: { _id: string; mealPlanName: string };
  weekStart: string;
  weekEnd: string;
  status: string;
  days: WeeklyMenuPopulatedDay[];
  createdAt: string;
  updatedAt: string;
}
