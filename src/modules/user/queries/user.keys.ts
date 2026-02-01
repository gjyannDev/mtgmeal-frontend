import type { GetAllCustomersParams } from "@/modules/user/services/user.services";

export const userKeys = {
  all: ["users"] as const,
  auth: () => [...userKeys.all, "auth"] as const,
  customers: () => [...userKeys.all, "customers"] as const,
  customerList: (params?: GetAllCustomersParams) =>
    [...userKeys.customers(), "list", params] as const,
};
