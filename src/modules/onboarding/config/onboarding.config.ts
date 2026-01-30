import {
  ActivityLevelEnum,
  FitnessGoalEnum,
  GenderEnum,
} from "@/modules/onboarding/onboarding.schema";

export const genderOptions = [
  { value: GenderEnum.male, label: "Male" },
  { value: GenderEnum.female, label: "Female" },
  { value: GenderEnum.other, label: "Other" },
];

export const activityLevelOptions = [
  {
    value: ActivityLevelEnum.sedentary,
    label: "Sedentary (little or no exercise)",
  },
  {
    value: ActivityLevelEnum.lightly_active,
    label: "Lightly Active (1-3 days/week)",
  },
  {
    value: ActivityLevelEnum.moderately_active,
    label: "Moderately Active (3-5 days/week)",
  },
  {
    value: ActivityLevelEnum.very_active,
    label: "Very Active (6-7 days/week)",
  },
  {
    value: ActivityLevelEnum.extra_active,
    label: "Extra Active (very hard exercise & physical job)",
  },
];

export const fitnessGoalOptions = [
  { value: FitnessGoalEnum.weight_loss, label: "Weight Loss" },
  { value: FitnessGoalEnum.muscle_gain, label: "Muscle Gain" },
  { value: FitnessGoalEnum.maintenance, label: "Maintain Current Weight" },
  { value: FitnessGoalEnum.improve_health, label: "Improve Overall Health" },
  { value: FitnessGoalEnum.increase_energy, label: "Increase Energy Levels" },
];
