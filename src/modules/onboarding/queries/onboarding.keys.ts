export const onboardingKeys = {
  all: ["onboarding"] as const,

  recommendation: {
    all: () => [...onboardingKeys.all, "recommendation"] as const,
    history: () => [...onboardingKeys.recommendation.all(), "history"] as const,
    latest: () => [...onboardingKeys.recommendation.all(), "latest"] as const,
  },
};
