import api from "@/app/config/axios.client";

export const getSalesTransactions = async () => {
  const res = await api.get("/sales/transactions");

  return res.data;
};
