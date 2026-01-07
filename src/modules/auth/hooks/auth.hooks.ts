import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  adminSignIn,
  customerSignUp,
  resetPassword,
  sendPasswordResetEmail,
  signOut,
  userSignIn,
  verifyEmail,
} from "../services/auth.services";
import type { ResetPasswordParams, SignInParams } from "../types/auth.types";
import type { UserReturnedData } from "@/modules/user/types/user.types";

export const useCustomerSignIn = () => {
  return useMutation<UserReturnedData, Error, SignInParams>({
    mutationFn: userSignIn,
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useAdminSignIn = () => {
  return useMutation<UserReturnedData, Error, SignInParams>({
    mutationFn: adminSignIn,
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

export const useSignout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.clear();
    },
    onError: (err) => {
      console.error(err);
    },
  });
};
