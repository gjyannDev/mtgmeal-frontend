import { useMutation } from "@tanstack/react-query";
import { customerSignUp, userSignIn } from "../services/user.services";

export const useSignIn = () => {
  return useMutation({
    mutationFn: userSignIn,
    onSuccess: (data) => {},
    onError: (err) => {
      console.error(err);
    },
  });
};

export const useSignUp = () => {
  return useMutation({
    mutationFn: customerSignUp,
    onSuccess: (data) => {},
    onError: (err) => {
      console.error(err);
    },
  });
};
