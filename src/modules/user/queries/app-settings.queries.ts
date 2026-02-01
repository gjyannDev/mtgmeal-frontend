import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { appSettingsService } from "../services/app-settings.services";
import type {
  AppSettings,
  CreateDeliveryAreaDto,
  DeliveryArea,
  UpdateBusinessHoursDto,
  UpdateBusinessInfoDto,
  UpdateDeliveryAreaDto,
  UpdateSubscriptionSettingsDto,
} from "../types/app-settings.types";

// ==================== QUERY KEYS ====================

export const appSettingsKeys = {
  all: ["app-settings"] as const,
  settings: () => [...appSettingsKeys.all, "settings"] as const,
  deliveryAreas: () => [...appSettingsKeys.all, "delivery-areas"] as const,
  deliveryArea: (id: string) =>
    [...appSettingsKeys.deliveryAreas(), id] as const,
};

// ==================== APP SETTINGS QUERIES ====================

export const useGetAppSettings = () => {
  return useQuery<AppSettings, Error>({
    queryKey: appSettingsKeys.settings(),
    queryFn: appSettingsService.getSettings,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// ==================== SUBSCRIPTION SETTINGS MUTATIONS ====================

export const useUpdateSubscriptionSettings = () => {
  const queryClient = useQueryClient();

  return useMutation<AppSettings, Error, UpdateSubscriptionSettingsDto>({
    mutationKey: ["update-subscription-settings"],
    mutationFn: (data) => appSettingsService.updateSubscriptionSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: appSettingsKeys.settings(),
      });
    },
  });
};

// ==================== BUSINESS HOURS MUTATIONS ====================

export const useUpdateBusinessHours = () => {
  const queryClient = useQueryClient();

  return useMutation<AppSettings, Error, UpdateBusinessHoursDto>({
    mutationKey: ["update-business-hours"],
    mutationFn: (data) => appSettingsService.updateBusinessHours(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: appSettingsKeys.settings(),
      });
    },
  });
};

// ==================== BUSINESS INFO MUTATIONS ====================

export const useUpdateBusinessInfo = () => {
  const queryClient = useQueryClient();

  return useMutation<AppSettings, Error, UpdateBusinessInfoDto>({
    mutationKey: ["update-business-info"],
    mutationFn: (data) => appSettingsService.updateBusinessInfo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: appSettingsKeys.settings(),
      });
    },
  });
};

// ==================== DELIVERY AREAS QUERIES ====================

export const useGetDeliveryAreas = () => {
  return useQuery<DeliveryArea[], Error>({
    queryKey: appSettingsKeys.deliveryAreas(),
    queryFn: appSettingsService.getAllDeliveryAreas,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useGetDeliveryAreaById = (areaId: string) => {
  return useQuery<DeliveryArea, Error>({
    queryKey: appSettingsKeys.deliveryArea(areaId),
    queryFn: () => appSettingsService.getDeliveryAreaById(areaId),
    enabled: !!areaId,
  });
};

// ==================== DELIVERY AREAS MUTATIONS ====================

export const useCreateDeliveryArea = () => {
  const queryClient = useQueryClient();

  return useMutation<DeliveryArea, Error, CreateDeliveryAreaDto>({
    mutationKey: ["create-delivery-area"],
    mutationFn: (data) => appSettingsService.createDeliveryArea(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: appSettingsKeys.deliveryAreas(),
      });
    },
  });
};

export const useUpdateDeliveryArea = () => {
  const queryClient = useQueryClient();

  return useMutation<
    DeliveryArea,
    Error,
    { areaId: string; data: UpdateDeliveryAreaDto }
  >({
    mutationKey: ["update-delivery-area"],
    mutationFn: ({ areaId, data }) =>
      appSettingsService.updateDeliveryArea(areaId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: appSettingsKeys.deliveryAreas(),
      });
    },
  });
};

export const useDeleteDeliveryArea = () => {
  const queryClient = useQueryClient();

  return useMutation<DeliveryArea, Error, string>({
    mutationKey: ["delete-delivery-area"],
    mutationFn: (areaId) => appSettingsService.deleteDeliveryArea(areaId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: appSettingsKeys.deliveryAreas(),
      });
    },
  });
};
