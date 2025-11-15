import { useMutation } from "@tanstack/react-query";
import { userSignIn } from "../services/user.services";

export const useSignIn = () => {
  return useMutation({
    mutationFn: userSignIn,
    onSuccess: (data) => {},
    onError: (err) => {
      console.error(err);
    },
  });
};
