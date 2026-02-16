import api from "@/app/config/axios.client";
import type { CreateSessionValues } from "../payment.schema";

export const createCheckoutSessionService = async (
  data: CreateSessionValues,
) => {
  const res = await api.post("/api/payment/checkout-session", data);

  return res.data;
};
