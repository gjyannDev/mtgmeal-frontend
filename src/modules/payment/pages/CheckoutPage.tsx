import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import { useGetAllAddress } from "@/modules/user/hooks/address.hooks";
import type { AddressFormValues } from "@/modules/user/user.schema";
import DefaultAddressCard from "../../user/components/address/DefaultAddressCard";

export default function CheckoutPage() {
  const currentMealPlanSelection = useCheckoutSelectionStore(
    (s) => s.currentMealPlanSelection
  );

  const { data: getAllAddress } = useGetAllAddress();

  const subtotal =
    (currentMealPlanSelection?.unitPrice ?? 0) *
    (currentMealPlanSelection?.quantity ?? 0);
  const shippingFee = 0;
  const totalPayment = 0;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 py-16 gap-24">
      <div className="w-full max-w-md">
        <Card className="border-none shadow-md rounded-2xl">
          <CardHeader className="border-none">
            <CardTitle className="text-lg font-display">Your Order</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 pt-0">
            {/* Item row */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="relative h-88 w-88 overflow-hidden rounded-md bg-muted shrink-0">
                  <img
                    src={currentMealPlanSelection?.imageUrl}
                    alt={currentMealPlanSelection?.mealPlanName}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-0.5 text-sm">
                  <p className="font-medium leading-snug">
                    {currentMealPlanSelection?.mealPlanName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {currentMealPlanSelection?.calories} /{" "}
                    {currentMealPlanSelection?.days} days /{" "}
                    {currentMealPlanSelection?.deliveryWindow}
                  </p>
                  <p className="text-xs text-black-secondary">
                    Delivery:{" "}
                    <span className="font-medium text-foreground">
                      {currentMealPlanSelection?.deliveryType}
                    </span>
                  </p>
                  <p className="text-xs text-black-secondary">
                    Start date:{" "}
                    <span className=" text-foreground">
                      {currentMealPlanSelection?.startDate}
                    </span>
                  </p>
                </div>
              </div>

              <p className="text-sm font-semibold">
                ₱{currentMealPlanSelection?.unitPrice}
              </p>
            </div>

            <Separator />

            {/* Price summary */}
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">
                  {shippingFee === 0 ? "Free" : shippingFee}
                </span>
              </div>

              <Separator className="my-2" />

              <div className="flex justify-between text-base font-semibold">
                <span>Total</span>
                <span>{totalPayment}</span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="py-32 pt-0 border-none">
            <Button className="w-full text-sm md:text-base" size="lg">
              Continue to Payment
            </Button>
          </CardFooter>
        </Card>
      </div>
      {/* Billing Address */}
      <div>
        <Card>
          <CardHeader className="border-none">
            <CardTitle className="text-lg font-display">
              Billing Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {/* Fixed this make sure the key is not index, but right now it's temporary */}
            {getAllAddress?.map((item: AddressFormValues, index: number) => (
              <DefaultAddressCard key={index} address={item}/>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
