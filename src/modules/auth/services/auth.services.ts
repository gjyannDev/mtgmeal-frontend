import { apiClient } from "@/app/api/api.client";
import type {
  ResetPasswordResponse,
  SignInParams,
  SignUpParams,
  SignUpResponse,
  VerifyOTPParams,
} from "../types/auth.types";
import type {
  ChangePasswordSelfServiceParams,
  ResetPasswordByUserIdParams,
} from "../types/auth.types";
import type { UserReturnedData } from "@/modules/user/types/user.types";

export const userSignIn = async ({ email, password }: SignInParams) => {
  const params = { email, password };
  return apiClient.post<UserReturnedData, typeof params>(
    "/api/auth/signin",
    params,
  );
};

export const customerSignUp = async ({
  email,
  password,
  confirmPassword,
}: SignUpParams) => {
  const params = {
    email: email,
    password: password,
    confirmPassword: confirmPassword,
  };

  return apiClient.post<SignUpResponse, typeof params>(
    "/api/auth/signup",
    params,
  );
};

export const verifyEmail = async ({ email, code }: VerifyOTPParams) => {
  return apiClient.post<UserReturnedData, VerifyOTPParams>(
    "/api/auth/email/verify",
    { email, code },
  );
};

export const sendPasswordResetEmail = async (email: string) => {
  return apiClient.post<{ emailSent: boolean }, { email: string }>(
    "/api/auth/password/forgot",
    { email },
  );
};

export const resendVerificationEmail = async (email: string) => {
  return apiClient.post<{ emailSent: boolean }, { email: string }>(
    "/api/auth/email/resend-verification",
    { email },
  );
};

export const resetPassword = async ({
  email,
  code,
  password,
}: ResetPasswordResponse) => {
  const params = {
    email,
    code,
    password,
  };

  return apiClient.post<{ reset: boolean }, typeof params>(
    "/api/auth/password/reset",
    params,
  );
};

export const signOut = async () => {
  return apiClient.get<{ loggedOut: boolean }>("/api/auth/logout");
};

export const adminSignIn = async ({ email, password }: SignInParams) => {
  const params = { email, password };
  return apiClient.post<UserReturnedData, typeof params>(
    "/api/auth/admin/signin",
    params,
  );
};

export const kitchenSignIn = async ({ email, password }: SignInParams) => {
  const params = { email, password };
  return apiClient.post<UserReturnedData, typeof params>(
    "/api/auth/kitchen/signin",
    params,
  );
};

export const resetPasswordByUserId = async ({
  userId,
  password,
}: ResetPasswordByUserIdParams) => {
  const body = { password };
  return apiClient.patch<{ reset: boolean }, typeof body>(
    `/api/auth/password/reset/${userId}`,
    body,
  );
};

export const changePasswordSelfService = async ({
  userId,
  currentPassword,
  newPassword,
}: ChangePasswordSelfServiceParams) => {
  const body = { currentPassword, newPassword };
  return apiClient.patch<{ reset: boolean }, typeof body>(
    `/api/auth/password/change/${userId}`,
    body,
  );
};

export const deleteCustomerAccount = async (password: string) => {
  return apiClient.post<{ deleted: boolean }, { password: string }>(
    "/api/auth/account/delete",
    { password },
  );
};

export type DeleteAccountPreCheck = {
  canDelete: boolean;
  blockedByActiveOrders: boolean;
  blockedByBusinessHours: boolean;
  blockingOrderCount: number;
  activeSubscriptionCount: number;
  upcomingOrderCount: number;
};

export const getDeleteAccountPreCheck = async () => {
  return apiClient.get<DeleteAccountPreCheck>("/api/auth/account/delete-check");
};
