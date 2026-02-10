import { apiClient } from "@/app/api/api.client";
import type {
  AppSettings,
  CreateDeliveryAreaDto,
  DeliveryArea,
  UpdateBusinessHoursDto,
  UpdateBusinessInfoDto,
  UpdateDeliveryAreaDto,
  UpdateSubscriptionSettingsDto,
} from "../types/app-settings.types";

class AppSettingsService {
  private readonly basePath = "/api/app-settings";

  // ==================== APP SETTINGS ====================

  getSettings = async (): Promise<AppSettings> => {
    return apiClient.get<AppSettings>(this.basePath);
  };

  updateSubscriptionSettings = async (
    data: UpdateSubscriptionSettingsDto,
  ): Promise<AppSettings> => {
    return apiClient.patch<AppSettings>(`${this.basePath}/subscription`, data);
  };

  updateBusinessHours = async (
    data: UpdateBusinessHoursDto,
  ): Promise<AppSettings> => {
    return apiClient.patch<AppSettings>(
      `${this.basePath}/business-hours`,
      data,
    );
  };

  updateBusinessInfo = async (
    data: UpdateBusinessInfoDto,
  ): Promise<AppSettings> => {
    return apiClient.patch<AppSettings>(`${this.basePath}/business-info`, data);
  };

  // ==================== DELIVERY AREAS ====================

  getAllDeliveryAreas = async (): Promise<DeliveryArea[]> => {
    return apiClient.get<DeliveryArea[]>(`${this.basePath}/delivery-areas`);
  };

  getDeliveryAreaById = async (areaId: string): Promise<DeliveryArea> => {
    return apiClient.get<DeliveryArea>(
      `${this.basePath}/delivery-areas/${areaId}`,
    );
  };

  createDeliveryArea = async (
    data: CreateDeliveryAreaDto,
  ): Promise<DeliveryArea> => {
    return apiClient.post<DeliveryArea>(
      `${this.basePath}/delivery-areas`,
      data,
    );
  };

  updateDeliveryArea = async (
    areaId: string,
    data: UpdateDeliveryAreaDto,
  ): Promise<DeliveryArea> => {
    return apiClient.patch<DeliveryArea>(
      `${this.basePath}/delivery-areas/${areaId}`,
      data,
    );
  };

  deleteDeliveryArea = async (areaId: string): Promise<DeliveryArea> => {
    return apiClient.delete<DeliveryArea>(
      `${this.basePath}/delivery-areas/${areaId}`,
    );
  };
}

export const appSettingsService = new AppSettingsService();
