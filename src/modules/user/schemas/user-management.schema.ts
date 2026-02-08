import { z } from "zod";

// Base user schema for creation
export const CreateUserBaseSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "kitchen", "rider"]),
});

// Admin/Kitchen profile schema - all fields are strings for form handling
export const AdminProfileSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  phoneNumber: z.string(),
});

// Rider profile schema - all fields are strings for form handling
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

// Combined schemas for creating users with profiles
// Supports both admin and kitchen roles
export const CreateAdminUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "kitchen"]),
  profile: AdminProfileSchema,
});

export const CreateKitchenUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.literal("kitchen"),
  profile: AdminProfileSchema,
});

export const CreateRiderUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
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
  email: z.string().email("Invalid email address").optional(),
  profile: AdminProfileSchema.partial().optional(),
});

export const UpdateRiderUserSchema = z.object({
  email: z.string().email("Invalid email address").optional(),
  profile: RiderProfileSchema.partial().optional(),
});

export type UpdateAdminUserFormValues = z.infer<typeof UpdateAdminUserSchema>;
export type UpdateRiderUserFormValues = z.infer<typeof UpdateRiderUserSchema>;
