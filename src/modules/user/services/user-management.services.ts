import { apiClient } from "@/app/api/api.client";
import type {
  GetStaffUsersParams,
  StaffUser,
  StaffUsersResponse,
} from "../types/user.types";
import type {
  CreateAdminUserFormValues,
  CreateKitchenUserFormValues,
  CreateRiderUserFormValues,
  UpdateAdminUserFormValues,
  UpdateRiderUserFormValues,
} from "../schemas/user-management.schema";

export class UserManagementService {
  private readonly basePath = "/api/user-management";

  getAllStaffUsers = async (
    params?: GetStaffUsersParams,
  ): Promise<StaffUsersResponse> => {
    const queryParams = new URLSearchParams();

    if (params?.role) queryParams.append("role", params.role);
    if (params?.isActive !== undefined)
      queryParams.append("isActive", String(params.isActive));
    if (params?.page) queryParams.append("page", String(params.page));
    if (params?.limit) queryParams.append("limit", String(params.limit));

    const queryString = queryParams.toString();
    const url = queryString
      ? `${this.basePath}/staff?${queryString}`
      : `${this.basePath}/staff`;

    return apiClient.get<StaffUsersResponse>(url);
  };

  createAdminUser = async (
    data: CreateAdminUserFormValues,
  ): Promise<{ user: StaffUser; profile: unknown }> => {
    return apiClient.post(`${this.basePath}/staff/admin`, data);
  };

  createKitchenUser = async (
    data: CreateKitchenUserFormValues,
  ): Promise<{ user: StaffUser; profile: unknown }> => {
    return apiClient.post(`${this.basePath}/staff/kitchen`, data);
  };

  createRiderUser = async (
    data: CreateRiderUserFormValues,
  ): Promise<{ user: StaffUser; profile: unknown }> => {
    return apiClient.post(`${this.basePath}/staff/rider`, data);
  };

  createStaffUser = async (
    data:
      | CreateAdminUserFormValues
      | CreateKitchenUserFormValues
      | CreateRiderUserFormValues,
  ): Promise<{ user: StaffUser; profile: unknown }> => {
    return apiClient.post(`${this.basePath}/staff`, data);
  };

  toggleUserStatus = async (userId: string): Promise<{ isActive: boolean }> => {
    return apiClient.patch(
      `${this.basePath}/staff/${userId}/toggle-status`,
      {},
    );
  };

  updateAdminUser = async (
    userId: string,
    data: UpdateAdminUserFormValues,
  ): Promise<{ user: StaffUser; profile: unknown }> => {
    return apiClient.patch(`${this.basePath}/staff/admin/${userId}`, data);
  };

  updateRiderUser = async (
    userId: string,
    data: UpdateRiderUserFormValues,
  ): Promise<{ user: StaffUser; profile: unknown }> => {
    return apiClient.patch(`${this.basePath}/staff/rider/${userId}`, data);
  };

  deleteStaffUser = async (userId: string): Promise<{ message: string }> => {
    return apiClient.delete(`${this.basePath}/staff/${userId}`);
  };
}

export const userManagementService = new UserManagementService();
