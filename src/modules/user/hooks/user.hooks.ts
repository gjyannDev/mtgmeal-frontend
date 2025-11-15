import { useMutation, useQuery } from "@tanstack/react-query";
import {
  customerSignUp,
  sendPasswordResetEmail,
  userSignIn,
  verifyEmail,
} from "../services/user.services";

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
    mutationFn: (email: string) => sendPasswordResetEmail(email ),
    onError: (err) => {
      console.error(err);
    },
  });
};
