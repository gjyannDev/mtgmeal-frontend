import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userManagementService } from "../services/user-management.services";
import type { GetStaffUsersParams } from "../types/user.types";
import type {
  CreateAdminUserFormValues,
  CreateKitchenUserFormValues,
  CreateRiderUserFormValues,
  UpdateAdminUserFormValues,
  UpdateRiderUserFormValues,
} from "../schemas/user-management.schema";

export const USER_MANAGEMENT_KEYS = {
  all: ["user-management"] as const,
  staffLists: () => [...USER_MANAGEMENT_KEYS.all, "staff"] as const,
  staffList: (params?: GetStaffUsersParams) =>
    [...USER_MANAGEMENT_KEYS.staffLists(), params] as const,
};

export const useGetStaffUsers = (params?: GetStaffUsersParams) => {
  return useQuery({
    queryKey: USER_MANAGEMENT_KEYS.staffList(params),
    queryFn: () => userManagementService.getAllStaffUsers(params),
  });
};

export const useCreateAdminUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAdminUserFormValues) =>
      userManagementService.createAdminUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_MANAGEMENT_KEYS.staffLists(),
      });
    },
  });
};

export const useCreateKitchenUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateKitchenUserFormValues) =>
      userManagementService.createKitchenUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_MANAGEMENT_KEYS.staffLists(),
      });
    },
  });
};

export const useCreateRiderUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRiderUserFormValues) =>
      userManagementService.createRiderUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_MANAGEMENT_KEYS.staffLists(),
      });
    },
  });
};

export const useCreateStaffUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      data:
        | CreateAdminUserFormValues
        | CreateKitchenUserFormValues
        | CreateRiderUserFormValues,
    ) => userManagementService.createStaffUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_MANAGEMENT_KEYS.staffLists(),
      });
    },
  });
};

export const useToggleUserStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) =>
      userManagementService.toggleUserStatus(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_MANAGEMENT_KEYS.staffLists(),
      });
    },
  });
};

export const useUpdateAdminUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: string;
      data: UpdateAdminUserFormValues;
    }) => userManagementService.updateAdminUser(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_MANAGEMENT_KEYS.staffLists(),
      });
    },
  });
};

export const useUpdateRiderUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: string;
      data: UpdateRiderUserFormValues;
    }) => userManagementService.updateRiderUser(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_MANAGEMENT_KEYS.staffLists(),
      });
    },
  });
};

export const useDeleteStaffUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) =>
      userManagementService.deleteStaffUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: USER_MANAGEMENT_KEYS.staffLists(),
      });
    },
  });
};
