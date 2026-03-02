import { apiClient } from "@/app/api/api.client";
import type {
  HealthProfile,
  RecommendationHistoryItem,
  RecommendationResult,
} from "../onboarding.schema";

export const getHealthProfile = async () => {
  return apiClient.get<HealthProfile | null>(
    "/api/ai-recommendation/health-profile",
  );
};

export const saveHealthProfile = async (healthProfile: HealthProfile) => {
  return apiClient.post<unknown, { healthProfile: HealthProfile }>(
    "/api/ai-recommendation/health-profile",
    { healthProfile },
  );
};

export const generateRecommendation = async (healthProfile: HealthProfile) => {
  return apiClient.post<RecommendationResult, { healthProfile: HealthProfile }>(
    "/api/ai-recommendation/generate",
    { healthProfile },
  );
};

export const completeOnboarding = async (healthProfile: HealthProfile) => {
  return apiClient.post<RecommendationResult, { healthProfile: HealthProfile }>(
    "/api/ai-recommendation/onboarding",
    { healthProfile },
  );
};

export const getRecommendationHistory = async () => {
  return apiClient.get<RecommendationHistoryItem[]>(
    "/api/ai-recommendation/history",
  );
};

export const getLatestRecommendation = async () => {
  return apiClient.get<RecommendationHistoryItem | null>(
    "/api/ai-recommendation/latest",
  );
};
