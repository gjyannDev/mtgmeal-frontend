import { create } from "zustand";
import type { RecommendationResult } from "../onboarding.schema";

export interface OnboardingStore {
  // State
  showRecommendationModal: boolean;
  recommendation: RecommendationResult | null;
  isOnboardingPending: boolean;

  // Actions
  setShowRecommendationModal: (show: boolean) => void;
  setRecommendation: (recommendation: RecommendationResult | null) => void;
  setIsOnboardingPending: (isPending: boolean) => void;
  openRecommendationModal: (recommendation: RecommendationResult) => void;
  closeRecommendationModal: () => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingStore>((set) => ({
  // Initial state
  showRecommendationModal: false,
  recommendation: null,
  isOnboardingPending: false,

  // Actions
  setShowRecommendationModal: (show) => set({ showRecommendationModal: show }),
  setRecommendation: (recommendation) => set({ recommendation }),
  setIsOnboardingPending: (isPending) =>
    set({ isOnboardingPending: isPending }),

  openRecommendationModal: (recommendation) =>
    set({
      showRecommendationModal: true,
      recommendation,
    }),

  closeRecommendationModal: () =>
    set({
      showRecommendationModal: false,
      recommendation: null,
    }),

  reset: () =>
    set({
      showRecommendationModal: false,
      recommendation: null,
      isOnboardingPending: false,
    }),
}));
