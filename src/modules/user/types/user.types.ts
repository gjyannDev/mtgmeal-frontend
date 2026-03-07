import type z from "zod";
import type { AddressReturnedData, UserReturnedSchema } from "../user.schema";

export type UserRole = "customer" | "admin" | "rider" | "kitchen";

export interface RoleGuardParams {
  requiredRole: UserRole | UserRole[];
  signInPath: string;
}

export interface CustomerDetailsTypes {
  data: UserReturnedData;
}

export type AuthUser = {
  _id: string;
  email: string;
  verified: boolean;
  role: "customer" | "admin" | "rider" | "kitchen";
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export const UserRoleEnum = {
  customer: "customer",
  admin: "admin",
  rider: "rider",
  kitchen: "kitchen",
} as const;

export interface DefaultAddressCardProps {
  address: AddressReturnedData;
}

export type UserRoleType = (typeof UserRoleEnum)[keyof typeof UserRoleEnum];

//User Types
export type UserReturnedData = z.infer<typeof UserReturnedSchema>;

// Admin Profile Types
export interface AdminProfile {
  _id: string;
  userId: string;
  fullName: string;
  phoneNumber: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Rider Profile Types
export interface RiderProfile {
  _id: string;
  userId: string;
  riderName: string;
  phoneNumber: string;
  deliveryAreas: string[];
  availableWindows: string[];
  vehicleType: string;
  vehiclePlateNumber: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Staff User with Profile
export interface StaffUser {
  _id: string;
  email: string;
  role: "admin" | "kitchen" | "rider";
  verified: boolean;
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string | null;
  profile: AdminProfile | RiderProfile | null;
}

export interface StaffUsersResponse {
  users: StaffUser[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface GetStaffUsersParams {
  role?: UserRole;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface ResolvedAddress {
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  coordinates: {
    latitude: number;
    longitude: number;
    accuracy: "rooftop" | "street" | "city" | "none";
  };
}

export interface AddressSearchFieldProps {
  label?: string;
  placeholder?: string;
  error?: string;
  onAddressSelect: (address: ResolvedAddress) => void;
  disabled?: boolean;
}
