import api from "@/app/config/axios.client";
import type {
  ResetPasswordResponse,
  SignInParams,
  SignUpParams,
} from "../types/auth.types";

export const userSignIn = async ({ email, password }: SignInParams) => {
  const params = {
    email: email,
    password: password,
  };

  const res = await api.post("/auth/signin", params);
  const data = res.data;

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
  const data = res.data;

  if (!data && data.success === false) {
    throw new Error(data.message || "Sign up failed");
  }

  return data;
};

export const verifyEmail = async (verificationCode: string) => {
  const res = await api.get(`/auth/email/verify/${verificationCode}`);

  return res.data;
};

export const sendPasswordResetEmail = async (email: string) => {
  const res = await api.post("/auth/password/forgot", { email });

  return res.data;
};

export const resetPassword = async ({
  verificationCode,
  password,
}: ResetPasswordResponse) => {
  const params = {
    verificationCode: verificationCode,
    password: password,
  };

  const res = await api.post("/auth/password/reset", params);

  return res.data;
};

export const signOut = async () => {
  const res = await api.get("/auth/logout");
  const data = res.data;

  if (!data && data.success === false) {
    throw new Error(data.message || "Sign out failed");
  }
  return data;
};

export const adminSignIn = async ({ email, password }: SignInParams) => {
  const params = {
    email: email,
    password: password,
  };

  const res = await api.post("/auth/admin/signin", params);
  const data = res.data;

  if (!data && data.success === false) {
    throw new Error(data.message || "Sign in failed");
  }

  return data;
};
