import { useQuery } from "@tanstack/react-query";
import { getUser } from "../services/user.services";
import type { AuthUser } from "../types/user.types";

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
