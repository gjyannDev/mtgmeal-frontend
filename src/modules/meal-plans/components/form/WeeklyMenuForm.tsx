import DateRangePicker from "@/components/range";
import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { navigate } from "@/lib/navigation";
import WeeklyMenuDayCard from "@/modules/meal-plans/components/cards/admin/WeeklyMenuDayCard";
import { SelectField } from "@/my-components/form/SelectField";
import { FormProvider } from "react-hook-form";
import {
  WeeklyMenuSchema,
  type WeeklyMenuFormValues,
} from "@/modules/meal-plans/meal-plans.schema";
import { useGetAllMealPlanCategory } from "@/modules/meal-plans/queries/meal.plan.queries";
import { generateWeekDays } from "@/modules/meal-plans/utils/meal.plan.utils";
import { mapMealPlanCategoryToOptions } from "@/utils/select-options.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useEffect, useRef } from "react";
import type { DateRange } from "react-day-picker";
import { useFieldArray, useForm } from "react-hook-form";
import { DateTime } from "luxon";
import type { WeeklyMenuFormProps } from "@/modules/meal-plans/types/meal.plan.types";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import { Calendar1 } from "lucide-react";

export default function WeeklyMenuForm({
  mode,
  initialData,
  onSubmit,
}: WeeklyMenuFormProps) {
  const form = useForm<WeeklyMenuFormValues>({
    resolver: zodResolver(WeeklyMenuSchema),
    shouldUnregister: false,
    defaultValues: {
      mealPlanId: initialData?.mealPlanId ?? "",
      weekStart: initialData?.weekStart ?? "",
      weekEnd: initialData?.weekEnd ?? "",
      status: initialData?.status ?? undefined,
      days: initialData?.days ?? [],
    },
  });

  const {
    handleSubmit,
    formState: { errors },
    control,
    setValue,
    watch,
  } = form;

  const { fields: dayFields } = useFieldArray({
    control,
    name: "days",
  });

  const weekStart = watch("weekStart");
  const weekEnd = watch("weekEnd");

  const hasValidWeekRange = Boolean(weekStart && weekEnd);

  const selectedRange = {
    from: weekStart ? new Date(weekStart) : undefined,
    to: weekEnd ? new Date(weekEnd) : undefined,
  };

  const { data: mealPlanCategories } = useGetAllMealPlanCategory();

  const mealPlanOptions = mapMealPlanCategoryToOptions(mealPlanCategories);

  const handleOnSubmit = (data: WeeklyMenuFormValues) => {
    const dto = WeeklyMenuSchema.parse(data);
    onSubmit(dto);
  };

  const handleDateRange = (range?: DateRange) => {
    const fmt = (d?: Date) => (d ? format(d, "yyyy-MM-dd") : "");
    const start = fmt(range?.from);
    const end = fmt(range?.to);

    setValue("weekStart", start, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("weekEnd", end, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const isInitialMount = useRef(mode === "update");

  useEffect(() => {
    if (!weekStart || !weekEnd) return;

    // In update mode, skip the first run so we don't overwrite existing slot data
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const generatedDays = generateWeekDays(weekStart, weekEnd);
    const normalizedDays: WeeklyMenuFormValues["days"] = generatedDays.map(
      (d) => ({
        date:
          typeof d.date === "string" ? d.date : format(d.date, "yyyy-MM-dd"),
        slots: [],
      }),
    );

    setValue("days", normalizedDays, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }, [weekStart, weekEnd, setValue]);

  return (
    <FormProvider {...form}>
      <form
        onSubmit={handleSubmit(handleOnSubmit)}
        className="flex flex-col gap-24 font-body"
      >
        <FieldSet>
          <FieldGroup className="flex flex-col gap-8 sm:flex-row sm:gap-72">
            <div className="flex flex-col gap">
              <h1 className="font-display">Menu Details</h1>
              <p className="font-body text-black-secondary text-sm">
                Enter details of the menu
              </p>
            </div>
            <div className="flex flex-col gap-24 w-full sm:max-w-lg">
              {/* Meal Plan  */}
              <SelectField
                name="mealPlanId"
                label="Meal Plan"
                control={control}
                placeholder="Select meal plan"
                options={mealPlanOptions}
                error={errors.mealPlanId?.message}
                width="w-[424px]"
                isClearable
              />

              <div className="flex flex-col gap-16 sm:flex-row sm:gap-24">
                {/* Status */}
                <SelectField
                  name="status"
                  label="Status"
                  control={control}
                  placeholder="Select status"
                  options={[
                    { value: "draft", label: "Draft" },
                    { value: "published", label: "Published" },
                  ]}
                  error={errors.status?.message}
                  width="w-[224px]"
                  isClearable
                />

                {/* Date Range */}
                <div className="flex flex-col gap-4">
                  <label className="text-sm font-display font-bold text-black-secondary">
                    Week Range
                  </label>
                  <DateRangePicker
                    value={selectedRange}
                    onChange={(range) => handleDateRange(range)}
                    disabled={(date: Date) =>
                      date.getDay() === 0 || date.getDay() === 6
                    }
                  />
                  {errors.weekEnd?.message && (
                    <p className="text-destructive text-xs">
                      {errors.weekEnd.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </FieldGroup>
          <FieldGroup>
            <div className="flex flex-col gap-24">
              <div className="flex flex-col gap">
                <h1 className="font-display">Choose Meals</h1>
                <p className="font-body text-black-secondary text-sm">
                  Select meals for a certain day of the week.
                </p>
              </div>
              {hasValidWeekRange ? (
                <div className="flex flex-row gap-8">
                  <p>Week of</p>
                  <h2 className="font-display">
                    {`${DateTime.fromISO(weekStart).toFormat(
                      "LLLL dd, yyyy",
                    )}  -  ${DateTime.fromISO(weekEnd).toFormat(
                      "LLLL dd, yyyy",
                    )}`}
                  </h2>
                </div>
              ) : null}
            </div>

            {!hasValidWeekRange ? (
              <EmptyStateSmallPage
                icon={Calendar1}
                title="Select a week to start"
                description="Choose a start and end date to generate days and select meals."
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 lg:gap-16">
                {dayFields.map((day, index) => (
                  <WeeklyMenuDayCard
                    key={day.id}
                    date={day.date}
                    dayIndex={index}
                  />
                ))}
              </div>
            )}
          </FieldGroup>
        </FieldSet>
        <div className="mt-auto flex flex-row gap-12">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => navigate("/admin/weekly-menu-builder")}
          >
            Cancel
          </Button>
          <Button data-testid="submit-item-btn" type="submit" size="sm">
            {mode === "create" ? "Create Menu" : "Update Menu"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
