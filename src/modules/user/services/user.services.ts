import api from "@/app/config/axios.client";
import type { SignInParams, SignUpParams } from "../types/user.types";

export const userSignIn = async ({ email, password }: SignInParams) => {
  const params = {
    email: email,
    password: password,
  };

  const res = await api.post("/auth/signin", params);
  const data = res?.data ?? res;

  if (!data && data.success === false) {
    throw new Error(data.message || "Sign in failed");
  }

  return data;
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

  const res = await api.post("/auth/signup", params);
  const data = res?.data ?? res;

  if (!data && data.success === false) {
    throw new Error(data.message || "Sign up failed");
  }

  return data;
};

export const verifyEmail = async (verificationCode: string) => {
  const res = await api.get(`/auth/email/verify/${verificationCode}`);

  return res;
};
