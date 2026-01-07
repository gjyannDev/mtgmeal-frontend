import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { navigate } from "@/lib/navigation";
import { useSubscriptionStore } from "@/modules/orders/stores/orders.store";
import type { SubscriptionValueType } from "@/modules/orders/types/orders.types";
import { formatDateMMDDYYYY } from "@/utils/date.utils";
import { capitalizeFirstLetter } from "@/utils/utils";
import { Circle } from "lucide-react";

export default function SubscriptionCard({
  subscription,
}: {
  subscription: SubscriptionValueType;
}) {
  const tx = subscription.saleTransactionId;
  const label =
    typeof tx === "string"
      ? "Not populated"
      : tx?.metadata?.label ?? "No label";

  const { setSubscription } = useSubscriptionStore();

  const handleDetailClick = () => {
    setSubscription(subscription);

    navigate(`/my-orders/${subscription._id}`);
  };

  return (
    <Card key={subscription._id} className="font-body text-black px-4 py-5">
      <CardHeader className="flex flex-col items-start border-none">
        <CardTitle className="text-left w-full m-0 p-0 flex flex-row justify-between text-lg">
          {capitalizeFirstLetter(label)}
          <Badge variant="outline">
            <Circle
              className={
                subscription.subscriptionStatus === "active"
                  ? "text-active"
                  : "text-destructive"
              }
            />
            {subscription.subscriptionStatus}
          </Badge>
        </CardTitle>
        <div className="w-full">
          <h1 className="font-display text-2xl text-left w-full">
            {subscription.mealPlanName}
          </h1>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-8">
          <div className="flex flex-row gap-2">
            <p className="text-accent">Start Date:</p>
            <h3 className="font-display">
              {formatDateMMDDYYYY(subscription.startDate)}
            </h3>
          </div>
          <div className="flex flex-row gap-2">
            <p className="text-accent">End Date:</p>
            <h3 className="font-display">
              {formatDateMMDDYYYY(subscription.endDate)}
            </h3>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-none">
        <Button
          data-testid="sub-detail-btn"
          type="button"
          size="sm"
          onClick={handleDetailClick}
          className="cursor-pointer"
        >
          Details
        </Button>
      </CardFooter>
    </Card>
  );
}
