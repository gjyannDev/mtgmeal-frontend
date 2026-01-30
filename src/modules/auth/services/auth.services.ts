import { apiClient } from "@/app/api/api.client";
import type {
  ResetPasswordResponse,
  SignInParams,
  SignUpParams,
} from "../types/auth.types";
import type {
  ChangePasswordSelfServiceParams,
  ResetPasswordByUserIdParams,
} from "../types/auth.types";
import type { UserReturnedData } from "@/modules/user/types/user.types";

export const userSignIn = async ({ email, password }: SignInParams) => {
  const params = { email, password };
  return apiClient.post<UserReturnedData, typeof params>(
    "/auth/signin",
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

  return apiClient.post<unknown, typeof params>("/auth/signup", params);
};

export const verifyEmail = async (verificationCode: string) => {
  return apiClient.get<UserReturnedData>(
    `/auth/email/verify/${verificationCode}`,
  );
};

export const sendPasswordResetEmail = async (email: string) => {
  return apiClient.post<{ emailSent: boolean }, { email: string }>(
    "/auth/password/forgot",
    { email },
  );
};

export const resetPassword = async ({
  verificationCode,
  password,
}: ResetPasswordResponse) => {
  const params = {
    verificationCode: verificationCode,
    password: password,
  };

  return apiClient.post<{ reset: boolean }, typeof params>(
    "/auth/password/reset",
    params,
  );
};

export const signOut = async () => {
  return apiClient.get<{ loggedOut: boolean }>("/auth/logout");
};

export const adminSignIn = async ({ email, password }: SignInParams) => {
  const params = { email, password };
  return apiClient.post<UserReturnedData, typeof params>(
    "/auth/admin/signin",
    params,
  );
};

export const resetPasswordByUserId = async ({
  userId,
  password,
}: ResetPasswordByUserIdParams) => {
  const body = { password };
  return apiClient.patch<{ reset: boolean }, typeof body>(
    `/auth/password/reset/${userId}`,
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
    `/auth/password/change/${userId}`,
    body,
  );
};
