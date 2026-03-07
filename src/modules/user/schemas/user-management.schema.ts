import { emailSchema, passwordSchema } from "@/modules/auth/auth.schema";
import { z } from "zod";

export const CreateUserBaseSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  role: z.enum(["admin", "kitchen", "rider"]),
});

export const AdminProfileSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  phoneNumber: z.string(),
});

export const RiderProfileSchema = z.object({
  riderName: z.string().min(1, "Rider name is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  deliveryAreas: z
    .array(z.string())
    .min(1, "At least one delivery area is required"),
  availableWindows: z
    .array(z.string())
    .min(1, "At least one available window is required"),
  vehicleType: z.string(),
  vehiclePlateNumber: z.string(),
});

export const CreateAdminUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  role: z.enum(["admin", "kitchen"]),
  profile: AdminProfileSchema,
});

export const CreateKitchenUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  role: z.literal("kitchen"),
  profile: AdminProfileSchema,
});

export const CreateRiderUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  role: z.literal("rider"),
  profile: RiderProfileSchema,
});

// Form values types
export type CreateAdminUserFormValues = z.infer<typeof CreateAdminUserSchema>;
export type CreateKitchenUserFormValues = z.infer<
  typeof CreateKitchenUserSchema
>;
export type CreateRiderUserFormValues = z.infer<typeof CreateRiderUserSchema>;
export type AdminProfileFormValues = z.infer<typeof AdminProfileSchema>;
export type RiderProfileFormValues = z.infer<typeof RiderProfileSchema>;

// Update schemas
export const UpdateAdminUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  profile: AdminProfileSchema.partial().optional(),
});

export const UpdateRiderUserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  profile: RiderProfileSchema.partial().optional(),
});

export type UpdateAdminUserFormValues = z.infer<typeof UpdateAdminUserSchema>;
export type UpdateRiderUserFormValues = z.infer<typeof UpdateRiderUserSchema>;
