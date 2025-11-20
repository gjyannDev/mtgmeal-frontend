import type z from "zod";
import { signInSchema, type signUpSchema } from "../user.schema";

export type UserRole = "customer" | "admin" | "rider" | "kitchen";

type SignInValues = z.infer<typeof signInSchema>;
type SignUpValues = z.infer<typeof signUpSchema>;

export type AuthValues = SignInValues &
  Partial<Pick<SignUpValues, "confirmPassword">>;

export interface SignInPageProps {
  role?: UserRole;
}

export interface SignInParams {
  email: string;
  password: string;
}

export interface SignUpParams extends SignInParams {
  confirmPassword: string;
}

export type ForgotPasswordParams = Pick<SignInParams, "email">;

export interface SignInResponse {
  success: boolean;
  message: string;
}

export interface ResetPasswordResponse {
  verificationCode: string;
  password: string;
}

export type ResetPasswordParams = ResetPasswordResponse;

export type AuthUser = {
  _id: string;
  email: string;
  verified: boolean;
  role: "customer" | "admin" | "rider";
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export interface RoleGuardParams {
  allowedRoles: UserRole[];
}

export interface CustomerDetailsTypes {
  data: AuthUser | undefined
}
