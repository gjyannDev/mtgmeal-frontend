import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { navigate } from "@/lib/navigation";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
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

export default function MealPlanDetailsPage() {
  const { id } = useParams();
  const { data: mealPlan } = useGetAllMealPlanCategoryById(id ?? "");
  const setMealPlanSelection = useCheckoutSelectionStore(
    (s) => s.setMealPlanSelection
  );
  const { setCart } = useUserCart();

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
      (pb) => pb.days === values.days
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
      (pb) => pb.days === values.days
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

  //TODO: Add a condition when loading is still true and show skeleton if true

  //TODO: Also check if mealPlan data is empty then show something else, to have a good UI / UX Experience
  return (
    <div className="flex flex-col gap-8 lg:gap-12">
      <Link to="/meal-plans">
        <ArrowLeft className="h-28 w-28" />
      </Link>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 xl:gap-40">
        {/* left Content */}
        <div className="flex flex-col md:sticky md:top-24 self-start md:mb-32 z-20">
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
              {/* TODO: need to add more validation for it so the format is always correct */}
              <DateSelectField
                control={form.control}
                name="startDate"
                label="Start Date"
                error={errors.startDate?.message}
              />
            </section>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-40 mb-56">
              <Button
                type="button"
                size="sm"
                className="flex-3"
                onClick={handleSetCart}
              >
                Add to Order
              </Button>

              <Button
                type="submit"
                size="sm"
                variant="outline"
                className="flex-1"
              >
                Subscribe Now
              </Button>
            </div>
          </form>
          {/* Add accordion to put details accoroding to the meal plan */}
        </div>
      </section>
    </div>
  );
}
