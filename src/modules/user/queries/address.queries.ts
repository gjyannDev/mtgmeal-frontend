import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addressService } from "../services/address.services";
import type {
  AddressReturnedData,
  DeliveryAreaValues,
  CreateAddressDto,
  UpdateAddressDto,
} from "../user.schema";

export const useCreateAddress = () => {
  const queryClient = useQueryClient();

  return useMutation<AddressReturnedData, Error, CreateAddressDto>({
    mutationKey: ["create-address"],
    mutationFn: async (formValues: CreateAddressDto) =>
      addressService.createAddressService(formValues),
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

export const useUpdateAddress = () => {
  const queryClient = useQueryClient();

  return useMutation<
    AddressReturnedData,
    Error,
    { formValues: UpdateAddressDto; addressId: string }
  >({
    mutationKey: ["update-address"],
    mutationFn: async ({ formValues, addressId }) =>
      addressService.updateAddressService(formValues, addressId),
    onSuccess: (updatedAddress) => {
      if (updatedAddress?.isDefault) {
        queryClient.setQueryData(["default-address"], updatedAddress);
      }

      queryClient.invalidateQueries({ queryKey: ["address"] });
      queryClient.invalidateQueries({ queryKey: ["default-address"] });
    },
  });
};

export const useDeleteAddress = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationKey: ["delete-address"],
    mutationFn: async (addressId: string) =>
      addressService.deleteAddressService(addressId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["address"] });
      queryClient.invalidateQueries({ queryKey: ["default-address"] });
    },
  });
};
