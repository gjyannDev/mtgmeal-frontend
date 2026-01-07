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
  isDefault: z.boolean().optional().default(false),
  email: z.string().email({ message: "Invalid email address" }),
});

//Delivery Area Zod Schema
export const DeliveryAreaSchema = z.object({
  _id: z.string().nonempty(),
  areaName: z.string().nonempty().min(1, "Area name is required."),
  deliveryFee: z.number().positive().min(1, "Delivery fee is required."),
});

export const DeliveryAreaWithId = DeliveryAreaSchema.extend({
  _id: z.string().nonempty().min(1, "Id is required."),
});

export type AddressFormValues = z.infer<typeof AddressSchema>;
export type DeliveryAreaValues = z.infer<typeof DeliveryAreaWithId>;

//User Zod Schema
export const UserSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  verified: z.boolean().default(false),
  role: z.enum(UserRoleEnum),
});

export const UserReturnedSchema = UserSchema.extend({
  _id: ObjectIdStringSchema,
  updateAt: DateSchema,
  createdAt: DateSchema,
});
