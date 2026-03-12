import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { GeneratingOverlay } from "@/my-components/ui/generating-overlay";
import { ALLERGEN_TAGS } from "@/constants/allergenTags";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { MultiSelectTagField } from "@/my-components/form/MultiSelectTagField";
import { SelectField } from "@/my-components/form/SelectField";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import {
  activityLevelOptions,
  fitnessGoalOptions,
  genderOptions,
} from "@/modules/onboarding/config/onboarding.config";
import {
  healthProfileSchema,
  type HealthProfileFormValues,
  type RecommendationHistoryItem,
} from "@/modules/onboarding/onboarding.schema";
import {
  useGenerateRecommendation,
  useGetHealthProfile,
  useGetLatestRecommendation,
  useGetRecommendationHistory,
  useSaveHealthProfile,
} from "@/modules/onboarding/queries/onboarding.queries";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  HistoryIcon,
  SparklesIcon,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function PreferencesDetailsPage() {
  const navigate = useNavigate();
  const [showHistory, setShowHistory] = useState(false);

  const { data: healthProfile, isLoading: isLoadingProfile } =
    useGetHealthProfile();
  const { data: latestRecommendation, isLoading: isLoadingRecommendation } =
    useGetLatestRecommendation();
  const { data: history } = useGetRecommendationHistory();

  const { mutate: saveProfile, isPending: isSaving } = useSaveHealthProfile();
  const { mutate: regenerate, isPending: isRegenerating } =
    useGenerateRecommendation();

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Health Profile",
  });

  const form = useForm<HealthProfileFormValues>({
    resolver: zodResolver(healthProfileSchema),
    defaultValues: {
      height: undefined,
      weight: undefined,
      age: undefined,
      gender: undefined,
      activityLevel: undefined,
      fitnessGoal: undefined,
      allergyTags: [],
      exclusionNotes: "",
    },
    values: healthProfile
      ? {
          height: healthProfile.height,
          weight: healthProfile.weight,
          age: healthProfile.age,
          gender: healthProfile.gender,
          activityLevel: healthProfile.activityLevel,
          fitnessGoal: healthProfile.fitnessGoal,
          allergyTags: healthProfile.allergyTags ?? [],
          exclusionNotes: healthProfile.exclusionNotes ?? "",
        }
      : undefined,
    mode: "onBlur",
  });

  const {
    register,
    control,
    handleSubmit,
    getValues,
    formState: { errors, isDirty },
  } = form;

  const handleSaveProfile = (data: HealthProfileFormValues) => {
    saveProfile(
      data,
      buildCallbacks("update", "Health profile", {
        successMessage: "Health profile updated successfully!",
      }),
    );
  };

  const handleRegenerate = () => {
    const currentValues = getValues();
    regenerate(
      currentValues,
      buildCallbacks("create", "Recommendation", {
        successMessage: "New recommendation generated!",
      }),
    );
  };

  if (isLoadingProfile) {
    return (
      <Card className="border-sm">
        <CardContent className="flex justify-center items-center py-16">
          <Spinner className="h-6 w-6" />
        </CardContent>
      </Card>
    );
  }

  if (!healthProfile) {
    return (
      <Card className="border-sm">
        <CardHeader>
          <CardTitle className="text-black">Preferences</CardTitle>
          <CardDescription className="text-black-secondary">
            Complete your onboarding to set up your health profile
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button size="sm" onClick={() => navigate("/onboarding")}>
            Complete Onboarding
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <GeneratingOverlay
        isGenerating={isRegenerating}
        message="Generating Recommendation..."
        description="We're analyzing your health profile to find the best meal plan for you."
      />
      {/* Health Profile Form */}
      <Card className="border-sm">
        <CardHeader>
          <CardTitle className="text-black">Health Profile</CardTitle>
          <CardDescription className="text-black-secondary">
            Update your health details to get better meal recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(handleSaveProfile)}
            className="space-y-6"
          >
            <FieldSet>
              <FieldGroup>
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-12 md:gap-24">
                  <TextField
                    name="height"
                    label="Height (cm)"
                    type="number"
                    placeholder="170"
                    register={register}
                    registerOptions={{ valueAsNumber: true }}
                    error={errors.height?.message}
                  />
                  <TextField
                    name="weight"
                    label="Weight (kg)"
                    type="number"
                    placeholder="70"
                    register={register}
                    registerOptions={{ valueAsNumber: true }}
                    error={errors.weight?.message}
                  />
                </div>

                <div className="grid grid-cols-2 gap-12 md:gap-24">
                  <TextField
                    name="age"
                    label="Age"
                    type="number"
                    placeholder="25"
                    register={register}
                    registerOptions={{ valueAsNumber: true }}
                    error={errors.age?.message}
                  />
                  <SelectField
                    name="gender"
                    label="Gender"
                    control={control}
                    placeholder="Select gender"
                    options={genderOptions}
                    error={errors.gender?.message}
                    fullWidth
                  />
                </div>

                {/* Activity & Goals */}
                <div className="grid grid-cols-2 gap-12 md:gap-24">
                  <SelectField
                    name="activityLevel"
                    label="Activity Level"
                    control={control}
                    placeholder="Select activity level"
                    options={activityLevelOptions}
                    error={errors.activityLevel?.message}
                    fullWidth
                  />
                  <SelectField
                    name="fitnessGoal"
                    label="Fitness Goal"
                    control={control}
                    placeholder="Select your goal"
                    options={fitnessGoalOptions}
                    error={errors.fitnessGoal?.message}
                    fullWidth
                  />
                </div>

                {/* Allergies */}
                <MultiSelectTagField
                  name="allergyTags"
                  label="Food Allergies"
                  control={control}
                  options={ALLERGEN_TAGS.map((t) => ({
                    value: t,
                    label: t.charAt(0).toUpperCase() + t.slice(1),
                  }))}
                  description="Select any food allergens that apply to you"
                />

                <TextAreaField
                  name="exclusionNotes"
                  label="Exclusion Notes (Optional)"
                  placeholder="e.g., Severe peanut allergy — no cross-contact..."
                  description="Any additional allergy or exclusion details for our kitchen team"
                  register={register}
                  error={errors.exclusionNotes?.message}
                />
              </FieldGroup>
            </FieldSet>

            <div className="flex justify-end">
              <Button type="submit" size="sm" disabled={isSaving || !isDirty}>
                {isSaving ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Latest Recommendation */}
      <Card className="border-sm">
        <CardHeader>
          <CardTitle className="text-black flex items-center gap-2">
            <SparklesIcon className="h-5 w-5 text-primary" />
            Current Recommendation
          </CardTitle>
          <CardDescription className="text-black-secondary">
            Your personalized meal plan recommendation based on your profile
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoadingRecommendation ? (
            <div className="flex justify-center py-8">
              <Spinner className="h-6 w-6" />
            </div>
          ) : latestRecommendation ? (
            <div className="flex flex-col gap-24">
              <div className="bg-linear-to-br from-primary/5 to-primary/10 rounded-lg p-6 border border-primary/20">
                <p className="text-xs text-primary font-medium uppercase tracking-wide mb-2">
                  Recommended for you
                </p>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {latestRecommendation.recommendedMealPlanName}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {latestRecommendation.explanation}
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const id =
                      typeof latestRecommendation.recommendedMealPlanId ===
                      "object"
                        ? latestRecommendation.recommendedMealPlanId._id
                        : latestRecommendation.recommendedMealPlanId;
                    navigate(`/meal-plans/${id}`);
                  }}
                >
                  View Meal Plan
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  onClick={handleRegenerate}
                  disabled={isRegenerating || isDirty}
                >
                  {isRegenerating ? (
                    <>
                      <Spinner className="mr-2 h-4 w-4" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="mr-2 h-4 w-4" />
                      {isDirty
                        ? "Save changes first"
                        : "Re-generate Recommendation"}
                    </>
                  )}
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground py-4">
              No recommendation yet. Save your profile and generate one!
            </p>
          )}
        </CardContent>
      </Card>

      {/* Recommendation History */}
      {history && history.length > 0 && (
        <Card className="border-sm py-12">
          <CardHeader className="flex items-center border-none">
            <button
              type="button"
              className="flex items-center justify-between w-full"
              onClick={() => setShowHistory((prev) => !prev)}
            >
              <div className="flex items-center gap-2">
                <HistoryIcon className="h-5 w-5 text-muted-foreground" />
                <CardTitle className="text-black">
                  Recommendation History
                </CardTitle>
              </div>
              <ChevronDownIcon
                className={`h-5 w-5 text-muted-foreground transition-transform ${
                  showHistory ? "rotate-180" : ""
                }`}
              />
            </button>
            <CardDescription className="text-black-secondary">
              See how your recommendations have evolved over time
            </CardDescription>
          </CardHeader>

          {showHistory && (
            <CardContent>
              <div className="space-y-4 flex flex-col gap-16">
                {history.map((item: RecommendationHistoryItem) => (
                  <Card key={item._id}>
                    <CardHeader>
                      <div className="flex items-center gap-12 ">
                        <CardTitle className="text-sm font-medium">
                          {item.recommendedMealPlanName}
                        </CardTitle>
                        <span>-</span>
                        <p className="text-xs text-muted-foreground">
                          {new Date(item.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </p>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-3 m-0">
                      <CardDescription className="text-sm">
                        {item.explanation}
                      </CardDescription>

                      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                        <span>
                          {item.healthProfileSnapshot.height}cm ·{" "}
                          {item.healthProfileSnapshot.weight}kg · Age{" "}
                          {item.healthProfileSnapshot.age}
                        </span>
                        <span>·</span>
                        <span className="capitalize">
                          {item.healthProfileSnapshot.fitnessGoal?.replace(
                            "_",
                            " ",
                          )}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}
