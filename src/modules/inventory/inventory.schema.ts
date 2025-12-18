import z from "zod";
import { UnitEnum } from "./types/inventory.types";

export const ItemUnitScehma = z
  .enum([
    UnitEnum.Kilogram,
    UnitEnum.Gram,
    UnitEnum.Piece,
    UnitEnum.Pieces,
    UnitEnum.Miligram,
    UnitEnum.Pound,
    UnitEnum.Ounce,
    UnitEnum.Liter,
    UnitEnum.Gallon,
    UnitEnum.Milimiter,
  ] as const)
  .refine((val) => Object.values(UnitEnum).includes(val), {
    message: "Unit must be a valid option",
  });

// Item Library Zod Schema
export const ItemSchema = z.object({
  sku: z
    .string()
    .min(1, { message: "SKU is required" })
    .transform((val) => val.toUpperCase().trim()),
  itemName: z
    .string()
    .min(1, { message: "Item name is required" })
    .transform((val) => val.trim()),
  unit: ItemUnitScehma,
  itemCategory: z.string().optional(),
  itemNotes: z.string().optional(),
  currentStock: z.number().refine((val) => !isNaN(val), {
    message: "Current stock must be a number",
  }),
  reorderLevel: z.number().optional(),
  unitCost: z
    .number()
    .nonnegative("Purchase cost cannot be negative.")
    .optional(),
});

export const UpdateItemDtoSchema = ItemSchema.partial();
export const ItemReturnedSchema = ItemSchema.extend({
  _id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export const itemWithIdSchema = ItemSchema.extend({
  id: z.string(),
});

export const PaginatedItemSchema = z.object({
  rows: z.array(ItemReturnedSchema),
  totalCount: z.number(),
});

export type PaginatedTableResponse = z.infer<typeof PaginatedItemSchema>
export type ItemRawData = z.infer<typeof ItemReturnedSchema>
export type ItemTableData = z.infer<typeof ItemReturnedSchema>;
export type ItemFormValues = z.infer<typeof ItemSchema>;
export type CreateItemDto = z.output<typeof ItemSchema>;
export type UpdateItemDto = z.output<typeof UpdateItemDtoSchema>;
export type ItemReturnedData = z.infer<typeof ItemReturnedSchema>;
