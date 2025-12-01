import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createAddressService,
  getAllAddressService,
  setDefaultAddressService,
} from "../services/address.services";
import type { AddressFormValues } from "../user.schema";

export const useCreateAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values: AddressFormValues) => {
      return createAddressService(values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["address"] });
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

export const useSetDefaultAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (addressId: string) =>
      setDefaultAddressService(addressId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["address"] });
    },
  });
};
