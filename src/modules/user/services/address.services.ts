import api from "@/app/config/axios.client";
import type { AddressFormValues } from "../user.schema";

export const createAddressService = async (data: AddressFormValues) => {
  const res = await api.post("/address/user/post-address", data);

  return res.data;
};

export const getAllAddressService = async () => {
  const res = await api.get("/address/user/get-all-address");

  return res.data;
};

export const getDefaultAddressService = async () => {
  const res = await api.get("/address/user/get-address");

  return res.data;
};

export const setDefaultAddressService = async (addressId: string) => {
  const res = await api.patch(`/address/user/set-default-address/${addressId}`);

  return res.data;
};

export const getAllDeliveryArea = async () => {
  const res = await api.get("/delivery-area/get-all-area");

  return res.data;
};
