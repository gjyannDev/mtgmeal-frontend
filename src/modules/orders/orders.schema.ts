import z from "zod";

export const DKVTableFilterSchema = z.object({
  kitchenDate: z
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
    }),
  deliveryWindow: z.string().optional(),
  deliveryArea: z.string().optional(),
});

export type DKVTableFilterValueTypes = z.infer<typeof DKVTableFilterSchema>;
