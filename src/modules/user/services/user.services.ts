import { apiClient } from "@/app/api/api.client";
import type { AuthUser } from "@/modules/user/types/user.types";

export class UserService {
  private readonly userBasePath = "/user";

  getUser = async (): Promise<AuthUser> => {
    return apiClient.get<AuthUser>(`${this.userBasePath}`);
  };
}

export const userService = new UserService();
