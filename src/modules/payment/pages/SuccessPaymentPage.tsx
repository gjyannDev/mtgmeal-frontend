import SuccessImage from "@/assets/images/success-img.svg";
import { Button } from "@/components/ui/button";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import { useUserCart } from "@/modules/meal-plans/stores/use-user-cart";
import { useEffect } from "react";
import { Link } from "react-router-dom";

//TODO: Add more details for it, like details of the subscribe meal plan
export default function SuccessPaymentPage() {
  const { removeCart } = useUserCart();
  const selectedCartItemIds = useCheckoutSelectionStore(
    (s) => s.selectedCartItemIds,
  );
  const clearSelection = useCheckoutSelectionStore((s) => s.clearSelection);

  useEffect(() => {
    if (selectedCartItemIds.length > 0) {
      selectedCartItemIds.forEach((id) => removeCart(id));
      clearSelection();
    }
  }, [selectedCartItemIds, removeCart, clearSelection]);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 gap-8">
      <div className="space-y-4">
        <img
          src={SuccessImage}
          alt="Payment Successfull illustration"
          className="h-124 mx-auto lg:h-172"
        />
        <h1 className="font-display text-3xl lg:text-4xl">Payment Success</h1>
      </div>
      <div className="max-w-xs space-y-12 lg:max-w-md">
        <p className="font-body text-sm text-black-secondary lg:text-lg">
          You have successfully subscribed.
        </p>

        <Button variant="default" size="sm">
          <Link to="/">Return Home</Link>
        </Button>
      </div>
    </section>
  );
}
