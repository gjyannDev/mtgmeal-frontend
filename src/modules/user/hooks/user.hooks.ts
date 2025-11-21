import { useMutation, useQuery } from "@tanstack/react-query";
import {
  customerSignUp,
  getUser,
  resetPassword,
  sendPasswordResetEmail,
  signOut,
  userSignIn,
  verifyEmail,
} from "../services/user.services";
import type { AuthUser, ResetPasswordParams } from "../types/user.types";

export const useSignIn = () => {
  return useMutation({
    mutationFn: userSignIn,
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useSignUp = () => {
  return useMutation({
    mutationFn: customerSignUp,
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useVerifyEmail = (verificationCode: string) => {
  return useQuery({
    queryKey: ["emailVerification", verificationCode],
    queryFn: () => verifyEmail(verificationCode),
  });
};

export const useSendPasswordResetEmail = () => {
  return useMutation({
    mutationFn: (email: string) => sendPasswordResetEmail(email),
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useResetUserPassword = () => {
  return useMutation({
    mutationFn: ({ verificationCode, password }: ResetPasswordParams) =>
      resetPassword({ verificationCode, password }),
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useAuthUser = (opts = {}) => {
  return useQuery<AuthUser>({
    queryKey: ["auth"],
    queryFn: getUser,
    staleTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    ...opts,
  });
};

export const useSignout = () => {
  return useMutation({
    mutationFn: signOut,
    onError: (err) => {
      console.error(err);
    },
  });
};
