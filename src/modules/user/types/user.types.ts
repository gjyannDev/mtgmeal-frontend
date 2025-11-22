export type UserRole = "customer" | "admin" | "rider" | "kitchen";

export interface RoleGuardParams {
  allowedRoles: UserRole[];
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
