import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createAddressService,
  getAllAddressService,
  getAllDeliveryArea,
  getDefaultAddressService,
  setDefaultAddressService,
} from "../services/address.services";
import type { AddressFormValues } from "../user.schema";

export const useCreateAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formValues: AddressFormValues) => {
      return createAddressService(formValues);
    },
    onSuccess: (createdAddress) => {
      if (createdAddress?.isDefault) {
        queryClient.setQueryData(["default-address"], createdAddress);
      }

      queryClient.invalidateQueries({
        queryKey: ["address"],
      });
      queryClient.invalidateQueries({
        queryKey: ["default-address"],
      });
    },
  });
};

export const useGetAllAddress = () => {
  return useQuery({
    queryKey: ["address"],
    queryFn: getAllAddressService,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useGetDefaultAddress = () => {
  return useQuery({
    queryKey: ["default-address"],
    queryFn: getDefaultAddressService,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useSetDefaultAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (addressId: string) =>
      setDefaultAddressService(addressId),
    onSuccess: (updatedDefaultAddress) => {
      queryClient.setQueryData(["default-address"], updatedDefaultAddress);

      queryClient.invalidateQueries({ queryKey: ["address"] });
      queryClient.invalidateQueries({ queryKey: ["default-address"] });
    },
  });
};

export const useGetAllDeliveryArea = () => {
  return useQuery({
    queryKey: ["delivery-area"],
    queryFn: getAllDeliveryArea,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};
