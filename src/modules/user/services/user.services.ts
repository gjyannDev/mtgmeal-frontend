import api from "@/app/config/axios.client";
import type { AuthUser } from "../types/user.types";

export const getUser = async (): Promise<AuthUser> => {
  const res = await api.get("/user");

  return res.data;
};
