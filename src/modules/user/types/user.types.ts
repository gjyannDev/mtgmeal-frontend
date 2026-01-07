import type z from "zod";
import type { AddressFormValues, UserReturnedSchema } from "../user.schema";

export type UserRole = "customer" | "admin" | "rider";

export interface RoleGuardParams {
  requiredRole: UserRole;
  signInPath: string;
}

export interface CustomerDetailsTypes {
  data: AuthUser | undefined;
}

export type AuthUser = {
  _id: string;
  email: string;
  verified: boolean;
  role: "customer" | "admin" | "rider";
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export const UserRoleEnum = {
  customer: "customer",
  admin: "admin",
  rider: "rider",
} as const;

export interface DefaultAddressCardProps {
  address: AddressFormValues;
}

export type UserRoleType = (typeof UserRoleEnum)[keyof typeof UserRoleEnum];

//User Types
export type UserReturnedData = z.infer<typeof UserReturnedSchema>;
