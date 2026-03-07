import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useUserCart } from "@/modules/meal-plans/stores/use-user-cart";
import { formatPeso } from "@/utils/utils";
import { ShoppingBag, Trash2Icon } from "lucide-react";
import { useForm } from "react-hook-form";
import { CheckboxField } from "@/my-components/form/CheckboxField";
import { useEffect } from "react";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import type { MealPlanSelection } from "@/modules/meal-plans/types/meal.plan.types";
import { navigate } from "@/lib/navigation";
import { MealPlanSelectionSchema } from "@/modules/meal-plans/meal-plans.schema";
import { getCurrentFormattedDate } from "@/utils/date.utils";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";

type SelectionForm = Record<string, boolean>;

//TODO: if customer try to add to order that have the same details then don't add it on the cart
export default function YourCartPage() {
  const { cart, removeCart } = useUserCart();
  const setMealPlanSelection = useCheckoutSelectionStore(
    (s) => s.setMealPlanSelection,
  );
  const setSelectedCartItemIds = useCheckoutSelectionStore(
    (s) => s.setSelectedCartItemIds,
  );

  const { control, watch, reset } = useForm<SelectionForm>({
    defaultValues: {},
  });

  const selections = watch();
  const selectedIds = Object.entries(selections)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    .filter(([_, checked]) => Boolean(checked))
    .map(([id]) => id);
  const canContinue = selectedIds.length === 1;
  const selectedItem = canContinue
    ? cart.find((c) => c.id === selectedIds[0])
    : undefined;

  const handleContinue = () => {
    if (!canContinue || !selectedItem) return;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id: _id, ...rest } = selectedItem;

    if (!rest.mealPlanId || !rest.optionLabel) {
      console.warn("Cart item missing required selection fields.");
      return;
    }

    const formSelection = MealPlanSelectionSchema.parse({
      optionLabel: rest.optionLabel,
      days: rest.days,
      deliveryWindow: rest.deliveryWindow === "PM" ? "PM" : "AM",
      deliveryType:
        rest.deliveryType === "store_pickup"
          ? "store_pickup"
          : "local_delivery",
      label: rest.label ?? "me",
      startDate: rest.startDate ?? getCurrentFormattedDate(),
    });

    const selection: MealPlanSelection = {
      ...formSelection,
      mealPlanId: rest.mealPlanId,
      mealPlanName: rest.mealPlanName,
      unitPrice: rest.unitPrice,
      mealsPerDay: rest.mealsPerDay ?? 0,
      calories: rest.calories,
      imageUrl: rest.imageUrl,
      quantity: rest.quantity ?? 1,
    };

    setMealPlanSelection([selection]);
    setSelectedCartItemIds(selectedIds);

    navigate("/payment/checkout");
  };

  useEffect(() => {
    const defaults: SelectionForm = {};
    cart.forEach((item) => {
      defaults[item.id] = false;
    });
    reset(defaults);
  }, [cart, reset]);

  return (
    <section className="flex flex-col gap-24 mb-40">
      <Helmet>
        <title>Your Cart | MTG Meal</title>
      </Helmet>
      <div className="max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
        <h1 className="font-display text-black text-3xl">Your Cart</h1>
      </div>
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-6 space-y-6">
          {cart.length !== 0 && cart ? (
            cart.map((item) => (
              <div key={item.id} className="space-y-4">
                <div className="flex flex-col items-start gap-12 mb-16 md:flex-row md:justify-between">
                  <div className="flex flex-row gap-12">
                    <CheckboxField
                      name={item.id as unknown as keyof SelectionForm}
                      control={control}
                      hideLabel
                      checkboxClassName="mt-2"
                    />
                    <div className="flex flex-row gap-12">
                      <img
                        src={item.imageUrl}
                        alt={item.mealPlanName}
                        className="h-72 w-72 rounded-sm object-cover"
                      />
                      <div className="flex-1">
                        <h2 className="font-semibold text-md">
                          {item.mealPlanName}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {`${item.calories} calories`}
                        </p>
                        <p className="text-sm text-muted-foreground">{`${item.days} days`}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row gap-16 items-center">
                    <p className="font-semibold">
                      {formatPeso(item.unitPrice)}
                    </p>
                    <Button
                      variant="ghost"
                      type="button"
                      className="text-xs text-red-500 hover:underline"
                      onClick={() => removeCart(item.id)}
                    >
                      <Trash2Icon size={18} />
                    </Button>
                  </div>
                </div>

                <Separator />
              </div>
            ))
          ) : (
            <EmptyStateSmallPage
              icon={ShoppingBag}
              title="Cart is Empty"
              description="It seems your still not browsing the meal plans. Browse now and add to order."
              buttonText="Browse Meal Plans"
              navigateString="/meal-plans"
            />
          )}

          {/* Footer */}
          <div className="flex flex-col gap-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Select one meal plan to start your subscription.
            </p>

            <Button
              data-testid="continue-sub-btn"
              type="button"
              size="sm"
              disabled={!canContinue}
              onClick={handleContinue}
            >
              Continue to Subscription
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
