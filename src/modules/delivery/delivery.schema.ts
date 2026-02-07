import z from "zod";

export const RiderTrackingFilterSchema = z.object({
  deliveryArea: z.string().optional(),
});

export type RiderTrackingFilterValues = z.infer<
  typeof RiderTrackingFilterSchema
>;
