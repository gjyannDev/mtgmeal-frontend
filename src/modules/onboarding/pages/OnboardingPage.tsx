import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { SelectField } from "@/my-components/form/SelectField";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import { MultiSelectTagField } from "@/my-components/form/MultiSelectTagField";
import { ALLERGEN_TAGS } from "@/constants/allergenTags";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  activityLevelOptions,
  fitnessGoalOptions,
  genderOptions,
} from "../config/onboarding.config";
import {
  healthProfileSchema,
  type HealthProfileFormValues,
} from "../onboarding.schema";
import { useCompleteOnboarding } from "../queries/onboarding.queries";
import { useOnboardingStore } from "../stores/onboarding.store";

export default function OnboardingPage() {
  const steps = ["Basic Info", "Activity & Goals", "Dietary Preferences"];
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const { openRecommendationModal } = useOnboardingStore();
  const { mutate: completeOnboarding, isPending } = useCompleteOnboarding();

  const form = useForm<HealthProfileFormValues>({
    resolver: zodResolver(healthProfileSchema),
    defaultValues: {
      height: undefined,
      weight: undefined,
      age: undefined,
      gender: undefined,
      activityLevel: undefined,
      fitnessGoal: undefined,
      // dietaryRestrictions: "",
      allergyTags: [],
      // dietaryFlags: [],
      exclusionNotes: "",
    },
    mode: "onBlur",
  });

  const {
    register,
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = form;

  const isLastStep = step === steps.length - 1;

  const handleNext = async (e: React.MouseEvent) => {
    e.preventDefault();

    let fieldsToValidate: (keyof HealthProfileFormValues)[] = [];

    if (step === 0) {
      fieldsToValidate = ["height", "weight", "age", "gender"];
    } else if (step === 1) {
      fieldsToValidate = ["activityLevel", "fitnessGoal"];
    }

    const isValid = await trigger(fieldsToValidate);
    if (!isValid) return;

    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleOnSubmit = (data: HealthProfileFormValues) => {
    completeOnboarding(data, {
      onSuccess: (recommendation) => {
        toast.success("Profile saved successfully!");
        openRecommendationModal(recommendation);
        navigate("/", { replace: true });
      },
      onError: () => {
        toast.error("Failed to save profile. Please try again.");
      },
    });
  };

  return (
    <section className="flex justify-center items-center py-32 px-4">
      <Card className="w-full max-w-lg py-24">
        <CardHeader className="text-center">
          <CardTitle className="text-xl leading-24 font-display flex flex-col gap-2 text-left md:text-2xl">
            Let's Personalize Your Experience
            <p className="text-xs text-muted-foreground font-body md:text-sm">
              Tell us about yourself so we can recommend the best meal plan for
              you
            </p>
          </CardTitle>

          {/* Step Indicator */}
          <div className="mb-16">
            <p className="text-xs text-muted-foreground mt-2">
              Step {step + 1} of {steps.length}: {steps[step]}
            </p>
          </div>
        </CardHeader>

        <CardContent className="pb-0">
          <form onSubmit={handleSubmit(handleOnSubmit)} className="space-y-6">
            {/* Step 1: Basic Info */}
            <div className={step === 0 ? "block" : "hidden"}>
              <FieldSet>
                <FieldGroup>
                  <div className="grid grid-cols-2 gap-4">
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
                </FieldGroup>
              </FieldSet>
            </div>

            {/* Step 2: Activity & Goals */}
            <div className={step === 1 ? "block" : "hidden"}>
              <FieldSet>
                <FieldGroup>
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
                </FieldGroup>
              </FieldSet>
            </div>

            {/* Step 3: Dietary Preferences */}
            <div className={step === 2 ? "block" : "hidden"}>
              <FieldSet>
                <FieldGroup>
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
                  {/* <MultiSelectTagField
                    name="dietaryFlags"
                    label="Dietary Preferences"
                    control={control}
                    options={DIETARY_FLAGS.map((t) => ({
                      value: t,
                      label: t.charAt(0).toUpperCase() + t.slice(1),
                    }))}
                    description="Select any dietary preferences"
                  /> */}
                  <TextAreaField
                    name="exclusionNotes"
                    label="Exclusion Notes (Optional)"
                    placeholder="e.g., Severe peanut allergy — no cross-contact..."
                    description="Any additional allergy or exclusion details for our kitchen team"
                    register={register}
                    error={errors.exclusionNotes?.message}
                  />
                  {/* <TextAreaField
                    name="dietaryRestrictions"
                    label="Other Dietary Restrictions (Optional)"
                    placeholder="e.g., Vegetarian, Lactose intolerant..."
                    description="Any other dietary information not covered above"
                    register={register}
                    error={errors.dietaryRestrictions?.message}
                  /> */}
                </FieldGroup>
              </FieldSet>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <div></div>
              <div className="flex gap-4">
                {step > 0 ? (
                  <Button
                    size="sm"
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    disabled={isPending}
                  >
                    Back
                  </Button>
                ) : (
                  <div />
                )}

                {isLastStep ? (
                  <Button type="submit" size="sm" disabled={isPending}>
                    {isPending ? (
                      <>
                        <Spinner className="mr-2 h-4 w-4" />
                        Analyzing...
                      </>
                    ) : (
                      "Recommend"
                    )}
                  </Button>
                ) : (
                  <Button type="button" size="sm" onClick={handleNext}>
                    Next
                  </Button>
                )}
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
