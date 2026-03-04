import type { UserRole } from "@/modules/user/types/user.types";
import z from "zod";
import type {
  ResetPasswordSelfServiceSchema,
  signInSchema,
  signUpSchema,
} from "../auth.schema";

type SignInValues = z.Infer<typeof signInSchema>;
type SignUpValues = z.infer<typeof signUpSchema>;

export type AuthValues = SignInValues &
  Partial<Pick<SignUpValues, "confirmPassword" | "agreedToPrivacyPolicy">>;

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
  email: string;
  code: string;
  password: string;
}

export type ResetPasswordParams = ResetPasswordResponse;

export type ResetPasswordByUserIdParams = {
  userId: string;
  password: string;
};

export type ChangePasswordSelfServiceParams = {
  userId: string;
  currentPassword: string;
  newPassword: string;
};

export type ResetPasswordSerlfServiceFormValues = z.infer<
  typeof ResetPasswordSelfServiceSchema
>;

export type VerifyOTPParams = {
  email: string;
  code: string;
};

export type SignUpResponse = {
  message: string;
  email: string;
};
