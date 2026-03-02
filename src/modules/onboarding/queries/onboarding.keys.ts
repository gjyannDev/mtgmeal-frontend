export const onboardingKeys = {
  all: ["onboarding"] as const,

  healthProfile: {
    detail: () => [...onboardingKeys.all, "health-profile"] as const,
  },

  recommendation: {
    all: () => [...onboardingKeys.all, "recommendation"] as const,
    history: () => [...onboardingKeys.recommendation.all(), "history"] as const,
    latest: () => [...onboardingKeys.recommendation.all(), "latest"] as const,
  },
};
