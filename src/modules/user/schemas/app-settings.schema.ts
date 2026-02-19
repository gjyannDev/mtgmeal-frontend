import z from "zod";

// Time Slot Schema
const TimeSlotSchema = z.object({
  open: z
    .string()
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format. Use HH:mm"),
  close: z
    .string()
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format. Use HH:mm"),
});

// Day Hours Schema
const DayHoursSchema = z.object({
  isOpen: z.boolean(),
  slots: z.array(TimeSlotSchema),
});

// Business Hours Schema
export const BusinessHoursSchema = z.object({
  monday: DayHoursSchema,
  tuesday: DayHoursSchema,
  wednesday: DayHoursSchema,
  thursday: DayHoursSchema,
  friday: DayHoursSchema,
  saturday: DayHoursSchema,
  sunday: DayHoursSchema,
});

// Business Info Schema
export const BusinessInfoSchema = z.object({
  businessName: z.string().min(1, "Business name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().optional(),
  postalCode: z.string().min(1, "Postal code is required"),
  country: z.string().min(1, "Country is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  email: z.string().email("Invalid email address"),
  website: z.string().optional(),
  description: z.string().optional(),
});

// Subscription Settings Schema
export const SubscriptionSettingsSchema = z.object({
  maxActiveSubscriptionsPerWeek: z
    .number()
    .int()
    .positive("Max subscriptions must be a positive number"),
  allowNewSubscriptions: z.boolean(),
  subscriptionCutoffTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format. Use HH:mm"),
});

// Create Delivery Area Schema
export const CreateDeliveryAreaSchema = z.object({
  areaName: z.string().min(1, "Area name is required"),
  deliveryFee: z.number().min(0, "Delivery fee must be 0 or greater"),
});

// Update Delivery Area Schema
export const UpdateDeliveryAreaSchema = z.object({
  areaName: z.string().min(1, "Area name is required").optional(),
  deliveryFee: z
    .number()
    .min(0, "Delivery fee must be 0 or greater")
    .optional(),
});

// Types
export type TimeSlotFormValue = z.infer<typeof TimeSlotSchema>;
export type DayHoursFormValue = z.infer<typeof DayHoursSchema>;
export type BusinessHoursFormValue = z.infer<typeof BusinessHoursSchema>;
export type BusinessInfoFormValue = z.infer<typeof BusinessInfoSchema>;
export type SubscriptionSettingsFormValue = z.infer<
  typeof SubscriptionSettingsSchema
>;
export type CreateDeliveryAreaFormValue = z.infer<
  typeof CreateDeliveryAreaSchema
>;
export type UpdateDeliveryAreaFormValue = z.infer<
  typeof UpdateDeliveryAreaSchema
>;
