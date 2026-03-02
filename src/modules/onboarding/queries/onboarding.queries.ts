import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  completeOnboarding,
  generateRecommendation,
  getHealthProfile,
  getLatestRecommendation,
  getRecommendationHistory,
  saveHealthProfile,
} from "../services/onboarding.services";
import { onboardingKeys } from "./onboarding.keys";
import type { HealthProfile, RecommendationResult } from "../onboarding.schema";

export const useGetHealthProfile = () => {
  return useQuery({
    queryKey: onboardingKeys.healthProfile.detail(),
    queryFn: getHealthProfile,
    staleTime: 1000 * 60 * 5,
  });
};

export const useSaveHealthProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (healthProfile: HealthProfile) =>
      saveHealthProfile(healthProfile),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: onboardingKeys.healthProfile.detail(),
      });
    },
    onError: (err) => {
      console.error("Failed to save health profile:", err);
    },
  });
};

export const useGenerateRecommendation = () => {
  const queryClient = useQueryClient();

  return useMutation<RecommendationResult, Error, HealthProfile>({
    mutationFn: (healthProfile: HealthProfile) =>
      generateRecommendation(healthProfile),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: onboardingKeys.recommendation.all(),
      });
    },
    onError: (err) => {
      console.error("Failed to generate recommendation:", err);
    },
  });
};

export const useCompleteOnboarding = () => {
  const queryClient = useQueryClient();

  return useMutation<RecommendationResult, Error, HealthProfile>({
    mutationFn: (healthProfile: HealthProfile) =>
      completeOnboarding(healthProfile),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: onboardingKeys.recommendation.all(),
      });
    },
    onError: (err) => {
      console.error("Failed to complete onboarding:", err);
    },
  });
};

export const useGetRecommendationHistory = () => {
  return useQuery({
    queryKey: onboardingKeys.recommendation.history(),
    queryFn: getRecommendationHistory,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useGetLatestRecommendation = () => {
  return useQuery({
    queryKey: onboardingKeys.recommendation.latest(),
    queryFn: getLatestRecommendation,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
