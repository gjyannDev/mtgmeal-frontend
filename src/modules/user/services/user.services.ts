import api from "@/app/config/axios.client";
import type { SignInParams } from "../types/user.types";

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
