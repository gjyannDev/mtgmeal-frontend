import { useQuery } from "@tanstack/react-query";
import type { AuthUser } from "../types/user.types";
import { userService } from "@/modules/user/services/user.services";

export const useAuthUser = (opts = {}) => {
  return useQuery<AuthUser, Error>({
    queryKey: ["auth"],
    queryFn: userService.getUser,
    staleTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
    ...opts,
  });
};
