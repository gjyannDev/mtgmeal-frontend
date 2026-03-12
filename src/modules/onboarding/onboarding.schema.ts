import z from "zod";

export const GenderEnum = {
  male: "male",
  female: "female",
  other: "other",
} as const;

export const ActivityLevelEnum = {
  sedentary: "sedentary",
  lightly_active: "lightly_active",
  moderately_active: "moderately_active",
  very_active: "very_active",
  extra_active: "extra_active",
} as const;

export const FitnessGoalEnum = {
  weight_loss: "weight_loss",
  muscle_gain: "muscle_gain",
  maintenance: "maintenance",
  improve_health: "improve_health",
  increase_energy: "increase_energy",
} as const;

export const healthProfileSchema = z.object({
  height: z
    .number()
    .min(50, "Height must be at least 50cm")
    .max(300, "Height must be less than 300cm"),
  weight: z
    .number()
    .min(20, "Weight must be at least 20kg")
    .max(500, "Weight must be less than 500kg"),
  age: z
    .number()
    .min(13, "Age must be at least 13")
    .max(120, "Age must be less than 120"),
  gender: z.enum([GenderEnum.male, GenderEnum.female, GenderEnum.other], {
    message: "Please select a gender",
  }),
  activityLevel: z.enum(
    [
      ActivityLevelEnum.sedentary,
      ActivityLevelEnum.lightly_active,
      ActivityLevelEnum.moderately_active,
      ActivityLevelEnum.very_active,
      ActivityLevelEnum.extra_active,
    ],
    {
      message: "Please select an activity level",
    },
  ),
  fitnessGoal: z.enum(
    [
      FitnessGoalEnum.weight_loss,
      FitnessGoalEnum.muscle_gain,
      FitnessGoalEnum.maintenance,
      FitnessGoalEnum.improve_health,
      FitnessGoalEnum.increase_energy,
    ],
    {
      message: "Please select a fitness goal",
    },
  ),
  dietaryRestrictions: z.string().max(500).optional(),
  allergyTags: z.array(z.string()).optional(),
  dietaryFlags: z.array(z.string()).optional(),
  exclusionNotes: z.string().max(500).optional(),
});

export type HealthProfileFormValues = z.infer<typeof healthProfileSchema>;

export type Gender = (typeof GenderEnum)[keyof typeof GenderEnum];
export type ActivityLevel =
  (typeof ActivityLevelEnum)[keyof typeof ActivityLevelEnum];
export type FitnessGoal =
  (typeof FitnessGoalEnum)[keyof typeof FitnessGoalEnum];

export interface HealthProfile {
  height: number;
  weight: number;
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
  fitnessGoal: FitnessGoal;
  dietaryRestrictions?: string;
  allergyTags?: string[];
  dietaryFlags?: string[];
  exclusionNotes?: string;
}

export interface RecommendationResult {
  recommendedMealPlanId: string;
  recommendedMealPlanName: string;
  explanation: string;
}

export interface RecommendationHistoryItem {
  _id: string;
  userId: string;
  recommendedMealPlanId: string | { _id: string; [key: string]: unknown };
  recommendedMealPlanName: string;
  explanation: string;
  healthProfileSnapshot: HealthProfile;
  createdAt: string;
  updatedAt: string;
}
