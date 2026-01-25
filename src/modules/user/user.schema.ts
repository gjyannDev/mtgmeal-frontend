import { emailSchema, passwordSchema } from "@/modules/auth/auth.schema";
import { UserRoleEnum } from "@/modules/user/types/user.types";
import { DateSchema, ObjectIdStringSchema } from "@/schema/common.schema";
import z from "zod";

//Address Zod Schema
export const AddressSchema = z.object({
  fullName: z.string().min(1, "Name is required"),
  line1: z.string().nonempty({ message: "Line1 is required" }),
  line2: z.string().optional(),
  city: z.string().nonempty({ message: "City is required" }),
  state: z.string().optional(),
  postalCode: z.string().nonempty({ message: "Postal code is required" }),
  country: z.string().nonempty({ message: "Country is required" }),
  phone: z.string().optional(),
  isDefault: z.boolean(),
  email: z.string().email({ message: "Invalid email address" }),
});

export const UpdateAddressDtoSchema = AddressSchema.partial();

export const AddressReturnedSchema = AddressSchema.extend({
  _id: ObjectIdStringSchema,
  createdAt: DateSchema,
  updatedAt: DateSchema,
});

export const PaginatedAddressSchema = z.object({
  rows: z.array(AddressReturnedSchema),
  totalCount: z.number(),
});

export type PaginatedAddressTableResponse = z.infer<
  typeof PaginatedAddressSchema
>;
export type AddressRawData = z.infer<typeof AddressReturnedSchema>;
export type AddressTableData = z.infer<typeof AddressReturnedSchema>;
export type AddressFormValues = z.infer<typeof AddressReturnedSchema>;
export type CreateAddressDto = z.output<typeof AddressSchema>;
export type AddressFormValueType = z.output<typeof AddressSchema>;
export type UpdateAddressDto = z.output<typeof UpdateAddressDtoSchema>;
export type AddressReturnedData = z.infer<typeof AddressReturnedSchema>;

//Delivery Area Zod Schema
export const DeliveryAreaSchema = z.object({
  _id: z.string().nonempty(),
  areaName: z.string().nonempty().min(1, "Area name is required."),
  deliveryFee: z.number().positive().min(1, "Delivery fee is required."),
});

export const DeliveryAreaWithId = DeliveryAreaSchema.extend({
  _id: z.string().nonempty().min(1, "Id is required."),
});

export type DeliveryAreaValues = z.infer<typeof DeliveryAreaWithId>;

//Health Profile Schema
export const HealthProfileSchema = z.object({
  height: z.number(),
  weight: z.number(),
  age: z.number(),
  gender: z.string(),
  activityLevel: z.string(),
  fitnessGoal: z.string(),
  dietaryRestrictions: z.string().optional(),
});

//User Zod Schema
export const UserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  verified: z.boolean().default(false),
  role: z.enum([
    UserRoleEnum.admin,
    UserRoleEnum.customer,
    UserRoleEnum.rider,
  ] as const),
  healthProfile: HealthProfileSchema.nullable().optional(),
  onboardingCompleted: z.boolean().default(false),
});

export const UserReturnedSchema = UserSchema.extend({
  _id: ObjectIdStringSchema,
  updatedAt: DateSchema,
  createdAt: DateSchema,
});
