import { useQuery } from "@tanstack/react-query";
import type { AuthUser } from "../types/user.types";
import {
  userService,
  type GetAllCustomersParams,
} from "@/modules/user/services/user.services";
import { userKeys } from "@/modules/user/queries/user.keys";

export const useAuthUser = (opts = {}) => {
  return useQuery<AuthUser, Error>({
    queryKey: userKeys.auth(),
    queryFn: userService.getUser,
    staleTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
    ...opts,
  });
};

export const useGetAllCustomers = (params?: GetAllCustomersParams) => {
  return useQuery({
    queryKey: userKeys.customerList(params),
    queryFn: () => userService.getAllCustomers(params),
  });
};
