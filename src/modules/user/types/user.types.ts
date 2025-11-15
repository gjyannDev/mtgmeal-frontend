import type z from "zod";
import type { signInSchema, signUpSchema } from "../user.schema";

export type UserRole = "customer" | "admin" | "rider" | "kitchen";

export interface SignInPageProps {
  role?: UserRole;
}

export interface SignInParams {
  email: string;
  password: string;
}

export interface SignInResponse {
  success: boolean;
  message: string;
}

type SignInValues = z.infer<typeof signInSchema>;
type SignUpValues = z.infer<typeof signUpSchema>;
// make confirmPassword optional so register accepts it for sign-in or sign-up
export type AuthValues = SignInValues &
  Partial<Pick<SignUpValues, "confirmPassword">>;
