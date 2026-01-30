import { apiClient } from "@/app/api/api.client";
import type {
  HealthProfile,
  RecommendationHistoryItem,
  RecommendationResult,
} from "../onboarding.schema";

export const saveHealthProfile = async (healthProfile: HealthProfile) => {
  return apiClient.post<unknown, { healthProfile: HealthProfile }>(
    "/ai-recommendation/health-profile",
    { healthProfile },
  );
};

export const generateRecommendation = async (healthProfile: HealthProfile) => {
  return apiClient.post<RecommendationResult, { healthProfile: HealthProfile }>(
    "/ai-recommendation/generate",
    { healthProfile },
  );
};

export const completeOnboarding = async (healthProfile: HealthProfile) => {
  return apiClient.post<RecommendationResult, { healthProfile: HealthProfile }>(
    "/ai-recommendation/onboarding",
    { healthProfile },
  );
};

export const getRecommendationHistory = async () => {
  return apiClient.get<RecommendationHistoryItem[]>(
    "/ai-recommendation/history",
  );
};

export const getLatestRecommendation = async () => {
  return apiClient.get<RecommendationHistoryItem | null>(
    "/ai-recommendation/latest",
  );
};
