import z from "zod";
import {
  ItemCategoryEnum,
  ItemPackagingEnum,
  UnitEnum,
} from "./types/inventory.types";
import { ObjectIdStringSchema } from "@/schema/common.schema";

export const ItemUnitSchema = z
  .enum([
    UnitEnum.Kilogram,
    UnitEnum.Gram,
    UnitEnum.Piece,
    UnitEnum.Liter,
    UnitEnum.Milliliter,
  ] as const)
  .refine((val) => Object.values(UnitEnum).includes(val), {
    message: "Unit must be a valid option",
  });

export const ItemPackagingSchema = z
  .enum(Object.values(ItemPackagingEnum) as [string, ...string[]])
  .optional();

export const ItemCategorySchema = z
  .enum(Object.values(ItemCategoryEnum) as [string, ...string[]])
  .optional();

// Item Library Zod Schema
export const ItemSchema = z.object({
  sku: z
    .string()
    .transform((val) => val.toUpperCase().trim())
    .optional(),
  itemName: z
    .string()
    .min(1, { message: "Item name is required" })
    .transform((val) => val.trim()),
  unit: ItemUnitSchema,
  itemUnit: ItemPackagingSchema,
  itemCategory: ItemCategorySchema,
  itemNotes: z.string().optional(),
  currentStock: z.number().refine((val) => !isNaN(val), {
    message: "Current stock must be a number",
  }),
  reorderLevel: z.number().optional(),
  expirationDate: z.string().optional().nullable(),
  unitCost: z
    .number()
    .nonnegative("Purchase cost cannot be negative.")
    .optional(),
});

export const UpdateItemDtoSchema = ItemSchema.partial();
export const ItemReturnedSchema = ItemSchema.extend({
  _id: z.string(),
  stockStatus: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const PaginatedItemSchema = z.object({
  rows: z.array(ItemReturnedSchema),
  totalCount: z.number(),
});

export type PaginatedItemTableResponse = z.infer<typeof PaginatedItemSchema>;
export type ItemRawData = z.infer<typeof ItemReturnedSchema>;
export type ItemTableData = z.infer<typeof ItemReturnedSchema>;
export type ItemFormValues = z.infer<typeof ItemSchema>;
export type CreateItemDto = z.output<typeof ItemSchema>;
export type UpdateItemDto = z.output<typeof UpdateItemDtoSchema>;
export type ItemReturnedData = z.infer<typeof ItemReturnedSchema>;

// Stock Adjustment Zod Schema
export const StockAdjustmentTypeEnum = {
  StockIn: "stock_in",
  StockOut: "stock_out",
} as const;

export const StockAdjustmentSchema = z.object({
  itemId: z.string().min(1, "Item ID is required."),
  type: z.enum(["stock_in", "stock_out"]),
  quantity: z
    .number({ error: "Quantity is required." })
    .positive("Quantity must be greater than 0."),
  reason: z.string().min(1, "Reason is required.").trim(),
  notes: z.string().optional(),
});

export type StockAdjustmentFormValues = z.infer<typeof StockAdjustmentSchema>;
export type StockAdjustmentDto = z.output<typeof StockAdjustmentSchema>;

// Meal Library Zod Schema
export const MealIngredientSchema = z.object({
  ingredientId: ObjectIdStringSchema,
  quantity: z.number().positive({
    message: "Quantity must be greater than 0",
  }),
  unit: ItemUnitSchema,
});

export const MealSchema = z.object({
  mealCategoryId: ObjectIdStringSchema.min(1, "Meal Category is required"),
  mealName: z
    .string()
    .min(1, { message: "Meal name is required" })
    .transform((val) => val.trim()),
  ingredientEntry: z
    .array(MealIngredientSchema)
    .min(1, { message: "At least one ingredient is required" }),
  allergenTags: z.array(z.string()),
});

export const PopulatedMealCategorySchema = z.object({
  _id: z.string(),
  name: z.string(),
});
export const UpdateMealDtoSchema = MealSchema.partial();

export const MealReturnedSchema = z.object({
  _id: z.string(),
  mealCategoryId: z.union([ObjectIdStringSchema, PopulatedMealCategorySchema]),
  mealCategoryName: z.string().optional(),
  mealName: z
    .string()
    .min(1, { message: "Meal name is required" })
    .transform((val) => val.trim()),
  ingredientEntry: z.array(MealIngredientSchema).default([]),
  allergenTags: z.array(z.string()).default([]),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const PaginatedMealSchema = z.object({
  rows: z.array(MealReturnedSchema),
  totalCount: z.number(),
});

export const MealOptionSchema = MealReturnedSchema.pick({
  _id: true,
  mealName: true,
});

export type MealOptionsReturnedData = z.infer<typeof MealOptionSchema>;
export type PaginatedMealTableResponse = z.infer<typeof PaginatedMealSchema>;
export type MealRawData = z.infer<typeof MealReturnedSchema>;
export type MealTableData = z.infer<typeof MealReturnedSchema>;
export type MealFormValues = z.infer<typeof MealSchema>;
export type CreateMealDto = z.output<typeof MealSchema>;
export type UpdateMealDto = z.output<typeof UpdateMealDtoSchema>;
export type MealReturnedData = z.infer<typeof MealReturnedSchema>;
export type IngredientValueType = z.infer<typeof MealIngredientSchema>;

// Meal Category Zod Schema
export const MealCategorySchema = z.object({
  name: z
    .string()
    .min(1, { message: "Category name is required" })
    .transform((val) => val.trim()),
  description: z.string().optional(),
});

export const UpdateMealCategoryDtoSchema = MealCategorySchema.partial();

export const MealCategoryReturnedSchema = MealCategorySchema.extend({
  _id: ObjectIdStringSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const PaginatedMealCategorySchema = z.object({
  rows: z.array(MealCategoryReturnedSchema),
  totalCount: z.number(),
});

export type MealCategoryFormValues = z.infer<typeof MealCategorySchema>;
export type CreateMealCategoryDto = z.output<typeof MealCategorySchema>;
export type UpdateMealCategoryDto = z.output<
  typeof UpdateMealCategoryDtoSchema
>;
export type MealCategoryReturnedData = z.infer<
  typeof MealCategoryReturnedSchema
>;
export type MealCategoryTableData = z.infer<typeof MealCategoryReturnedSchema>;
export type MealCategoryRawData = z.infer<typeof MealCategoryReturnedSchema>;
export type PaginatedMealCategoryTableResponse = z.infer<
  typeof PaginatedMealCategorySchema
>;

// Meal Plan Meal Zod Schema
export const NutritionalSchema = z.object({
  calories: z.number().default(0),
  protein: z.number().default(0),
  carbs: z.number().default(0),
  fats: z.number().default(0),
});

export const MealPlanMealSchema = z.object({
  mealPlanId: ObjectIdStringSchema,
  mealId: ObjectIdStringSchema,
  nutritional: NutritionalSchema,
});

export const UpdateMealPlanMealSchema = MealPlanMealSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field must be provided for update" },
);

export const MealPlanMealReturnedSchema = MealPlanMealSchema.extend({
  _id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const MealPlanMealEntrySchema = z.object({
  mealPlanCategoryId: ObjectIdStringSchema,
  calories: z.number().nonnegative(),
  protein: z.number().nonnegative(),
  carbs: z.number().nonnegative(),
  fats: z.number().nonnegative(),
});

export const MealPlanMealFormSchema = z.object({
  mealId: ObjectIdStringSchema,
  entries: z.array(MealPlanMealEntrySchema).min(1),
});

export const MealWithPlanMacrosSchema = z.object({
  mealCategoryId: ObjectIdStringSchema.min(1, "Meal Category is required"),
  mealName: z
    .string()
    .min(1, { message: "Meal name is required" })
    .transform((val) => val.trim()),
  ingredientEntry: z
    .array(MealIngredientSchema)
    .min(1, { message: "At least one ingredient is required" }),
  allergenTags: z.array(z.string()),
  mealPlanMacros: z
    .array(MealPlanMealEntrySchema)
    .min(1, { message: "At least one meal plan macro is required" }),
});

export const AddIngredientDialogSchema = z.object({
  mealName: z.string().default(""),
  mealCategoryId: z.string().default(""),
  mealPlanMacros: z.array(MealPlanMealEntrySchema).default([]),
  ingredientEntry: z
    .array(MealIngredientSchema)
    .min(1, "Ingredient is required"),
});

export type MealWithPlanMacrosFormValues = z.infer<
  typeof MealWithPlanMacrosSchema
>;
export type MealPlanMealFormValues = z.infer<typeof MealPlanMealFormSchema>;
export type CreateMealPlanMealDto = z.output<typeof MealPlanMealSchema>;
export type UpdateMealPlanMealDto = z.output<typeof UpdateMealPlanMealSchema>;
export type MealPlanMealValueType = z.infer<typeof MealPlanMealSchema>;
export type MealPlanMealReturnedData = z.infer<
  typeof MealPlanMealReturnedSchema
>;
