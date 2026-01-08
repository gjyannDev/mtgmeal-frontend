import { apiClient } from "@/app/api/api.client";
import type {
  AddressReturnedData,
  CreateAddressDto,
  DeliveryAreaValues,
} from "../user.schema";

class AddressService {
  private readonly basepath = "/user";

  createAddressService = async (
    data: CreateAddressDto
  ): Promise<AddressReturnedData> => {
    return apiClient.post<AddressReturnedData>(
      `${this.basepath}/post-address`,
      data
    );
  };

  getAllAddressService = async (): Promise<AddressReturnedData[]> => {
    return apiClient.get<AddressReturnedData[]>(
      `${this.basepath}/get-all-address`
    );
  };

  getDefaultAddressService = async (): Promise<AddressReturnedData> => {
    return apiClient.get<AddressReturnedData>(`${this.basepath}/get-address`);
  };

  setDefaultAddressService = async (
    addressId: string
  ): Promise<AddressReturnedData> => {
    return apiClient.patch<AddressReturnedData>(
      `${this.basepath}/set-default-address/${addressId}`
    );
  };

  getAllDeliveryAreaService = async (): Promise<DeliveryAreaValues[]> => {
    return apiClient.get<DeliveryAreaValues[]>(`${this.basepath}/get-all-area`);
  };
}

export const addressService = new AddressService();
