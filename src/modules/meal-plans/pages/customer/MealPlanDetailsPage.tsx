import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { navigate } from "@/lib/navigation";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import {
  MealPlanSelectionSchema,
  type MealPlanSelectionFormValues,
} from "../../meal-plans.schema";
import { useGetAllMealPlanCategoryById } from "../../queries/meal.plan.queries";
import { useCheckoutSelectionStore } from "../../stores/plan-selection.store";
import type { MealPlanOption } from "../../types/meal.plan.types";
import { useUserCart } from "@/modules/meal-plans/stores/use-user-cart";
import { generateUUID } from "@/utils/utils";
import {
  useGetAppSettings,
  useGetDeliveryAreas,
} from "@/modules/user/queries/app-settings.queries";
import { useGetWeeklySubscriptionCounts } from "@/modules/orders/queries/orders.queries";
import { AccordionField } from "@/my-components/ui/AccordionField";
import { Badge } from "@/components/ui/badge";

export default function MealPlanDetailsPage() {
  const { id } = useParams();
  const { data: mealPlan } = useGetAllMealPlanCategoryById(id ?? "");
  const { data: appSettings } = useGetAppSettings();
  const { data: weeklyCounts } = useGetWeeklySubscriptionCounts();
  const setMealPlanSelection = useCheckoutSelectionStore(
    (s) => s.setMealPlanSelection,
  );
  const { setCart } = useUserCart();

  const allowNewSubscriptions =
    appSettings?.subscriptionSettings?.allowNewSubscriptions ?? true;
  const maxPerWeek =
    appSettings?.subscriptionSettings?.maxActiveSubscriptionsPerWeek ?? 500;

  const fullWeekDates = useMemo(() => {
    const set = new Set<string>();
    if (!weeklyCounts) return set;
    for (const wc of weeklyCounts) {
      if (wc.count >= maxPerWeek) {
        set.add(wc.weekStart);
      }
    }
    return set;
  }, [weeklyCounts, maxPerWeek]);

  const { data: deliveryAreas } = useGetDeliveryAreas();

  const nextMondays = useMemo(() => {
    const mondays: string[] = [];
    const today = new Date();
    const current = new Date(today);

    while (current.getDay() !== 1) {
      current.setDate(current.getDate() + 1);
    }

    while (mondays.length < 3) {
      const year = current.getFullYear();
      const month = String(current.getMonth() + 1).padStart(2, "0");
      const day = String(current.getDate()).padStart(2, "0");
      const iso = `${year}-${month}-${day}`;

      if (!fullWeekDates.has(iso)) {
        const formatted = current.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });
        mondays.push(formatted);
      }

      current.setDate(current.getDate() + 7);
    }

    return mondays;
  }, [fullWeekDates]);

  const disabledDays = useMemo(() => {
    const matchers: import("react-day-picker").Matcher[] = [
      (date: Date) => date.getDay() !== 1,
      { before: new Date() },
    ];

    if (fullWeekDates.size > 0) {
      matchers.push((date: Date) => {
        if (date.getDay() !== 1) return false;

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const iso = `${year}-${month}-${day}`;

        return fullWeekDates.has(iso);
      });
    }

    return matchers;
  }, [fullWeekDates]);

  const defaultOption = mealPlan?.options[0];
  const defaultDays = mealPlan?.dayBundles[0];

  const form = useForm<MealPlanSelectionFormValues>({
    resolver: zodResolver(MealPlanSelectionSchema),
    defaultValues: {
      days: defaultDays,
      deliveryWindow: "AM",
      deliveryType: "local_delivery",
      label: "me",
      startDate: "",
      optionLabel: defaultOption?.label,
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const selectedOptionLabel = watch("optionLabel");
  const selectedDays = watch("days");

  const selectedOption: MealPlanOption | undefined =
    mealPlan?.options.find((opt) => opt.label === selectedOptionLabel) ??
    defaultOption;

  const priceForSelectedDays =
    selectedOption?.pricesPerBundle.find((pb) => pb.days === selectedDays)
      ?.price ?? 0;

  const unitPrice = priceForSelectedDays;

  const handleOnSubmit = (values: MealPlanSelectionFormValues) => {
    if (!mealPlan) return;
    const option = mealPlan.options.find((o) => o.label === values.optionLabel);
    if (!option) return;

    const priceObj = option.pricesPerBundle.find(
      (pb) => pb.days === values.days,
    );

    if (!priceObj) return;

    const payload = {
      ...values,
      mealPlanId: mealPlan._id,
      mealPlanName: mealPlan.mealPlanName,
      unitPrice: priceObj.price,
      mealsPerDay: option.mealsPerDay,
      calories: option.calories,
      imageUrl: mealPlan.thumbnailImages[0].url,
      quantity: 1,
    };

    setMealPlanSelection([payload]);

    navigate("/payment/checkout");
  };

  const onAddToCart = (values: MealPlanSelectionFormValues) => {
    if (!mealPlan) return;

    const option = mealPlan.options.find((o) => o.label === values.optionLabel);
    if (!option) return;

    const priceObj = option.pricesPerBundle.find(
      (pb) => pb.days === values.days,
    );
    if (!priceObj) return;

    const hash = generateUUID();

    const payload = {
      id: hash,
      mealPlanId: mealPlan._id,
      mealPlanName: mealPlan.mealPlanName,
      optionLabel: values.optionLabel,
      days: values.days,
      calories: option.calories,
      mealsPerDay: option.mealsPerDay,
      unitPrice: priceObj.price,
      quantity: 1,
      imageUrl: mealPlan.thumbnailImages[0].url,
      deliveryWindow: values.deliveryWindow,
      deliveryType: values.deliveryType,
      label: values.label,
      startDate: values.startDate,
    };

    setCart(payload);
  };

  const handleSetCart = handleSubmit(onAddToCart);

  return (
    <div className="flex flex-col gap-8 lg:gap-12 md:mb-32">
      <Link to="/meal-plans">
        <ArrowLeft className="h-28 w-28" />
      </Link>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 xl:gap-40">
        {/* left Content */}
        <div className="flex flex-col md:sticky md:top-24 self-start z-20">
          <img
            src={mealPlan?.thumbnailImages[0].url}
            className="w-full max-w-[756px] h-[496px] rounded-2xl shadow-md object-cover"
          />
        </div>
        {/* Right Content */}
        <div className="flex flex-col gap-24 xl:max-w-md">
          <section className="flex flex-col gap-2">
            <h1 className="font-display text-3xl">{mealPlan?.mealPlanName}</h1>
            <div className="flex flex-col">
              <Label htmlFor="description" className="text-md font-semibold">
                Description:
              </Label>
              <p className="font-body text-sm text-black-secondary lg:max-w-sm lg:text-md">
                {mealPlan?.description}
              </p>
            </div>
            <div className="text-xl font-body text-black-secondary">
              ₱ {unitPrice.toLocaleString()}{" "}
            </div>
          </section>

          <form onSubmit={handleSubmit(handleOnSubmit)}>
            <section className="flex flex-col gap-12">
              {/* Average calories and Meals Per day*/}
              <div className="flex gap-2 font-body text-xs text-muted-foreground lg:text-base">
                <p>
                  Meals Per Day:
                  <span className="text-black">
                    {" "}
                    {selectedOption?.mealsPerDay} Meals
                  </span>
                </p>
                <p>
                  Average Calories:
                  <span className="text-black">
                    {" "}
                    {selectedOption?.calories} kcal
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {mealPlan?.options.map((option) => {
                  const isActive = option.label === selectedOptionLabel;

                  return (
                    <Button
                      key={option.label}
                      type="button"
                      variant={isActive ? "default" : "outline"}
                      size="sm2"
                      onClick={() =>
                        setValue("optionLabel", option.label, {
                          shouldValidate: true,
                        })
                      }
                    >
                      {option.calories} kcal
                    </Button>
                  );
                })}
              </div>
              {errors.optionLabel && (
                <p className="text-xs text-destructive">
                  {errors.optionLabel.message}
                </p>
              )}
            </section>

            {/* Days */}
            <section className="space-y-1 mt-24">
              <Label className="text-sm font-display font-bold text-black-secondary">
                Days
              </Label>
              <div className="flex flex-wrap gap-2">
                {mealPlan?.dayBundles.map((days) => {
                  const isActive = days === selectedDays;
                  return (
                    <Button
                      key={days}
                      type="button"
                      variant={isActive ? "default" : "outline"}
                      size="sm2"
                      onClick={() =>
                        setValue("days", days, { shouldValidate: true })
                      }
                    >
                      {days} days
                    </Button>
                  );
                })}
              </div>
              {errors.days && (
                <p className="text-xs text-destructive">
                  {errors.days.message}
                </p>
              )}
            </section>

            {/* Delivery Window */}
            <section className="space-y-1 mt-24">
              <Label className="text-sm font-display font-bold text-black-secondary">
                Delivery Window ( Mon - Fri )
              </Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm2"
                  variant={
                    watch("deliveryWindow") === "AM" ? "default" : "outline"
                  }
                  onClick={() =>
                    setValue("deliveryWindow", "AM", {
                      shouldValidate: true,
                    })
                  }
                >
                  Morning Delivery
                </Button>
                <Button
                  type="button"
                  size="sm2"
                  variant={
                    watch("deliveryWindow") === "PM" ? "default" : "outline"
                  }
                  onClick={() =>
                    setValue("deliveryWindow", "PM", {
                      shouldValidate: true,
                    })
                  }
                >
                  Night Delivery
                </Button>
              </div>
              {errors.deliveryWindow && (
                <p className="text-xs text-destructive">
                  {errors.deliveryWindow.message}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Note: Night delivery cutoff 10:00 AM 1 day before selected start
                date.
              </p>
            </section>

            {/* Delivery Type */}
            <section className="space-y-1 mt-24">
              <Label className="text-sm font-display font-bold text-black-secondary">
                Delivery Type
              </Label>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm2"
                  variant={
                    watch("deliveryType") === "local_delivery"
                      ? "default"
                      : "outline"
                  }
                  onClick={() =>
                    setValue("deliveryType", "local_delivery", {
                      shouldValidate: true,
                    })
                  }
                >
                  Local Delivery
                </Button>
                <Button
                  type="button"
                  size="sm2"
                  variant={
                    watch("deliveryType") === "store_pickup"
                      ? "default"
                      : "outline"
                  }
                  onClick={() =>
                    setValue("deliveryType", "store_pickup", {
                      shouldValidate: true,
                    })
                  }
                >
                  Store Pickup
                </Button>
              </div>
              {errors.deliveryType && (
                <p className="text-xs text-destructive">
                  {errors.deliveryType.message}
                </p>
              )}
            </section>

            {/* Label */}
            <section className="space-y-1 mt-24">
              <Label className="text-sm font-display font-bold text-black-secondary">
                Who is this meal for?
              </Label>
              <TextField
                name="label"
                placeholder="Enter label"
                register={register}
                error={errors.label?.message}
              />
            </section>

            {/* Start Date */}
            <section className="space-y-1 mt-24">
              <DateSelectField
                control={form.control}
                name="startDate"
                label="Start Date (Mondays only)"
                error={errors.startDate?.message}
                disabled={disabledDays}
              />
              <p className="text-xs text-muted-foreground">
                Subscriptions start on Mondays only. Grayed-out Mondays are
                fully booked.
              </p>
            </section>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-40">
              <Button
                type="button"
                size="sm"
                className="flex-3"
                disabled={!allowNewSubscriptions}
                onClick={handleSetCart}
              >
                Add to Order
              </Button>

              <Button
                type="submit"
                size="sm"
                variant="outline"
                className="flex-1"
                disabled={!allowNewSubscriptions}
              >
                Subscribe Now
              </Button>
            </div>
            {!allowNewSubscriptions && (
              <p className="text-sm text-destructive font-medium -mt-32 mb-56">
                New subscriptions are currently not available. Please check back
                later.
              </p>
            )}
          </form>
          {/* Plan Details Accordion */}
          <section>
            <AccordionField
              defaultValue="included"
              sections={[
                {
                  value: "included",
                  trigger: "What's Included",
                  content: (
                    <div className="flex flex-col gap-3">
                      <div className="font-body text-sm">
                        <p className="text-black">
                          <strong>{selectedOption?.mealsPerDay ?? 0}</strong>{" "}
                          meals per day
                        </p>
                        <p className="text-black">
                          <strong>{selectedOption?.calories ?? 0}</strong> kcal
                          average per day
                        </p>
                        <p className="text-black">
                          <strong>{selectedDays}</strong> days total
                          subscription
                        </p>
                      </div>
                      {mealPlan?.description && (
                        <p className="text-sm text-muted-foreground">
                          {mealPlan.description}
                        </p>
                      )}
                    </div>
                  ),
                },
                {
                  value: "delivery",
                  trigger: "Delivery Areas & Fees",
                  content: (
                    <div className="flex flex-col gap-3">
                      {deliveryAreas && deliveryAreas.length > 0 ? (
                        <>
                          <p className="text-xs text-muted-foreground">
                            Available delivery areas:
                          </p>
                          <ul className="space-y-2">
                            {deliveryAreas.map((area) => (
                              <li
                                key={area._id}
                                className="flex justify-between items-center text-sm border-b border-gray-100 pb-2"
                              >
                                <span className="font-medium text-black">
                                  {area.areaName}
                                </span>
                                <span className="text-black-secondary">
                                  ₱ {area.deliveryFee.toLocaleString()}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <p className="text-xs text-muted-foreground mt-2">
                            Delivery fees are added at checkout.
                          </p>
                        </>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          No delivery areas available at this time.
                        </p>
                      )}
                    </div>
                  ),
                },
                {
                  value: "schedule",
                  trigger: "Schedule & Start Rules",
                  content: (
                    <div className="flex flex-col gap-3">
                      <div>
                        <p className="text-sm font-semibold text-black mb-1">
                          Start Day Rules
                        </p>
                        <ul className="text-sm space-y-1 list-disc pl-5 text-black-secondary">
                          <li>Subscriptions start on Mondays only</li>
                          <li>
                            Delivery occurs Monday through Friday during your
                            selected window
                          </li>
                          <li>
                            Night delivery cutoff: 10:00 AM one day before start
                            date
                          </li>
                        </ul>
                      </div>
                      {nextMondays.length > 0 && (
                        <div>
                          <p className="text-sm font-semibold text-black mb-1">
                            Next Available Mondays
                          </p>
                          <ul className="text-sm space-y-1 text-black-secondary">
                            {nextMondays.map((monday, idx) => (
                              <li key={idx} className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full" />
                                {monday}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <p className="text-xs text-muted-foreground">
                        Grayed-out Mondays on the calendar are at full capacity.
                      </p>
                    </div>
                  ),
                },
                {
                  value: "terms",
                  trigger: "Subscription Terms",
                  badge: !allowNewSubscriptions ? (
                    <Badge variant="destructive" className="text-xs">
                      Unavailable
                    </Badge>
                  ) : undefined,
                  content: (
                    <div className="flex flex-col gap-3">
                      <div>
                        <p className="text-sm font-semibold text-black mb-1">
                          Subscription Status
                        </p>
                        <p className="text-sm text-black-secondary">
                          New subscriptions are currently:{" "}
                          <strong
                            className={
                              allowNewSubscriptions
                                ? "text-green-600"
                                : "text-destructive"
                            }
                          >
                            {allowNewSubscriptions
                              ? "Available"
                              : "Unavailable"}
                          </strong>
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-black mb-1">
                          Cancellation Policy
                        </p>
                        <p className="text-sm text-black-secondary">
                          You can cancel your subscription at any time.
                          Cancellation requests are processed within 24-48
                          hours.
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-black mb-1">
                          Need Help?
                        </p>
                        <p className="text-sm text-black-secondary">
                          Contact support for assistance with your subscription,
                          delivery, or meal preferences.
                        </p>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </section>
        </div>
      </section>
    </div>
  );
}
