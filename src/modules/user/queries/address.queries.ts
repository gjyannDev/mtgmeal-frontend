import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addressService } from "../services/address.services";
import type {
  AddressFormValues,
  AddressReturnedData,
  DeliveryAreaValues,
} from "../user.schema";

export const useCreateAddress = () => {
  const queryClient = useQueryClient();

  return useMutation<AddressReturnedData, Error, AddressFormValues>({
    mutationKey: ["create-address"],
    mutationFn: async (formValues: AddressFormValues) => {
      return addressService.createAddressService(formValues);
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
  return useQuery<AddressReturnedData[], Error>({
    queryKey: ["address"],
    queryFn: addressService.getAllAddressService,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useGetDefaultAddress = () => {
  return useQuery<AddressReturnedData, Error>({
    queryKey: ["default-address"],
    queryFn: addressService.getDefaultAddressService,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useSetDefaultAddress = () => {
  const queryClient = useQueryClient();

  return useMutation<AddressReturnedData, Error, string>({
    mutationKey: ["set-default-address"],
    mutationFn: async (addressId: string) =>
      addressService.setDefaultAddressService(addressId),
    onSuccess: (updatedDefaultAddress) => {
      queryClient.setQueryData(["default-address"], updatedDefaultAddress);

      queryClient.invalidateQueries({ queryKey: ["address"] });
      queryClient.invalidateQueries({ queryKey: ["default-address"] });
    },
  });
};

export const useGetAllDeliveryArea = () => {
  return useQuery<DeliveryAreaValues[], Error>({
    queryKey: ["delivery-area"],
    queryFn: addressService.getAllDeliveryAreaService,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};
