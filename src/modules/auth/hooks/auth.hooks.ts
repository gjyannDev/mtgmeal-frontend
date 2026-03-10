import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  adminSignIn,
  customerSignUp,
  changePasswordSelfService,
  deleteCustomerAccount,
  getDeleteAccountPreCheck,
  kitchenSignIn,
  resendVerificationEmail,
  resetPassword,
  resetPasswordByUserId,
  sendPasswordResetEmail,
  signOut,
  userSignIn,
  verifyEmail,
} from "../services/auth.services";
import type { DeleteAccountPreCheck } from "../services/auth.services";
import type {
  ChangePasswordSelfServiceParams,
  ResetPasswordByUserIdParams,
  ResetPasswordParams,
  SignInParams,
  VerifyOTPParams,
} from "../types/auth.types";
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

export const useKitchenSignIn = () => {
  return useMutation<UserReturnedData, Error, SignInParams>({
    mutationFn: kitchenSignIn,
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

export const useVerifyEmail = () => {
  return useMutation<UserReturnedData, Error, VerifyOTPParams>({
    mutationFn: ({ email, code }) => verifyEmail({ email, code }),
    onError: (err) => {
      console.error(err);
    },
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

export const useResendVerificationEmail = () => {
  return useMutation({
    mutationFn: (email: string) => resendVerificationEmail(email),
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useResetUserPassword = () => {
  return useMutation({
    mutationFn: ({ email, code, password }: ResetPasswordParams) =>
      resetPassword({ email, code, password }),
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useResetPasswordByUserId = () => {
  return useMutation<{ reset: boolean }, Error, ResetPasswordByUserIdParams>({
    mutationKey: ["password-reset-by-user-id"],
    mutationFn: ({ userId, password }) =>
      resetPasswordByUserId({ userId, password }),
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useChangePasswordSelfService = () => {
  const queryClient = useQueryClient();

  return useMutation<
    { reset: boolean },
    Error,
    ChangePasswordSelfServiceParams
  >({
    mutationKey: ["password-change-self"],
    mutationFn: ({ userId, currentPassword, newPassword }) =>
      changePasswordSelfService({ userId, currentPassword, newPassword }),
    onSuccess: () => {
      // Backend clears cookies; clearing client cache helps ensure clean state
      queryClient.clear();
    },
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

export const useDeleteAccount = () => {
  return useMutation<{ deleted: boolean }, Error, string>({
    mutationKey: ["delete-account"],
    mutationFn: (password: string) => deleteCustomerAccount(password),
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useDeleteAccountPreCheck = (enabled: boolean) => {
  return useQuery<DeleteAccountPreCheck, Error>({
    queryKey: ["delete-account-precheck"],
    queryFn: getDeleteAccountPreCheck,
    enabled,
    staleTime: 30_000,
    retry: false,
  });
};
