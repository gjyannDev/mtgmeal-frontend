import { Link, useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Truck,
  Clock,
  Package,
  Circle,
  Notebook,
  MapPin,
  User2,
  Clipboard,
  CreditCard,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useSubscriptionStore } from "@/modules/orders/stores/orders.store";
import {
  capitalizeFirstLetter,
  formatAddress,
  formatCurrencyAmount,
  formatDeliveryType,
} from "@/utils/utils";
import type { OrderStatusEnum } from "@/modules/orders/types/orders.types";
import { useGetOrderSubscription } from "@/modules/orders/queries/orders.queries";
import { transformOrdersSubscriptionData } from "@/modules/orders/utils/orders.utils";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import { CancelSubscriptionDialog } from "@/modules/orders/components/dialog/CancelSubscriptionDialog";
import { useMemo, useState } from "react";

const PAGE_SIZE = 10;

const statusConfig: Record<
  (typeof OrderStatusEnum)[keyof typeof OrderStatusEnum],
  { label: string; className: string }
> = {
  scheduled: {
    label: "Scheduled",
    className: "text-muted-foreground",
  },
  in_kitchen: {
    label: "In Kitchen",
    className: "text-orange-500",
  },
  prepared: {
    label: "Prepared",
    className: "text-blue-600",
  },
  delivered: {
    label: "Delivered",
    className: "text-green-600",
  },
  cancelled: {
    label: "Cancelled",
    className: "text-red-600",
  },
};

export default function OrderSubcriptionDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { subscription } = useSubscriptionStore();

  const { data: ordersData } = useGetOrderSubscription(id ?? "");
  const orders = useMemo(
    () => (ordersData ? transformOrdersSubscriptionData(ordersData) : []),
    [ordersData],
  );

  const tx = subscription?.saleTransactionId;
  const address =
    typeof tx === "string"
      ? "Not populated"
      : (formatAddress(tx?.metadata?.address) ?? "No Address");
  const label =
    typeof tx === "string"
      ? "Not populated"
      : (tx?.metadata?.label ?? "No label");
  const customerNotes =
    typeof tx === "string"
      ? "Not populated"
      : (tx?.metadata?.customerNotes ?? "No notes provided");
  const subscriptionPrice =
    typeof tx === "string" ? null : (tx?.amount ?? null);

  // Calculate refund estimate for cancellation dialog
  const refundEstimate = useMemo(() => {
    if (!subscription || !orders.length) {
      return { daysRemaining: 0, estimatedRefund: 0 };
    }

    const daysUsed = orders.filter(
      (order) => order.status === "delivered" || order.status === "cancelled",
    ).length;
    const totalDays = subscription.daysOccurences;
    const daysRemaining = Math.max(0, totalDays - daysUsed);

    // Calculate using actual transaction amount
    const totalAmount = typeof tx === "string" ? 0 : (tx?.amount ?? 0);
    const pricePerDay = totalDays > 0 ? totalAmount / totalDays : 0;
    const cancellationFee = 50000;
    const estimatedRefund = Math.max(
      0,
      daysRemaining * pricePerDay - cancellationFee,
    );

    return { daysRemaining, estimatedRefund, cancellationFee };
  }, [subscription, orders, tx]);

  const [showAll, setShowAll] = useState(false);

  if (!subscription) return null;

  const isActive = subscription.subscriptionStatus === "active";
  const visibleOrders = showAll ? orders : orders.slice(0, PAGE_SIZE);
  const hasMore = orders.length > PAGE_SIZE;

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-3xl space-y-8 lg:mx-0 lg:max-w-full">
        <div className="flex items-center gap-12">
          <Link to="/my-orders">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="font-display text-2xl">
              {subscription.mealPlanName}
            </h1>
          </div>
        </div>
        <div className="my-16">
          <h2 className="font-display text-lg">Subscription Details</h2>
          <p className="font-body text-muted-foreground text-sm">
            View your current plan, delivery preferences, and renewal
            information at a glance.
          </p>
        </div>
        {/* Details Card */}
        <div className="flex flex-col gap-24 my-32 lg:flex-row lg:gap-8 lg:items-stretch">
          <Card className="rounded-2xl shadow-sm lg:flex-1 h-full flex flex-col">
            <CardContent className="p-6 flex-1 flex flex-col">
              <div className="space-y-6">
                {/* Plan */}
                <div className="flex items-center gap-3">
                  <span className="shrink-0">
                    <Package className="h-5 w-5 text-muted-foreground" />
                  </span>
                  <div className="w-full">
                    <p className="text-sm text-muted-foreground">Meal Plan</p>
                    <div className="flex justify-between">
                      <p className="font-medium text-sm">
                        {subscription.mealPlanName}
                      </p>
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
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Price */}
                {subscriptionPrice !== null && (
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Subscription Price
                      </p>
                      <p className="font-medium text-sm">
                        {formatCurrencyAmount(subscriptionPrice)}
                      </p>
                    </div>
                  </div>
                )}

                <Separator />

                {/* Delivery Info */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Truck className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Delivery Type
                      </p>
                      <p className="font-medium text-sm">
                        {formatDeliveryType(subscription.deliveryType)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Delivery Window
                      </p>
                      <p className="font-medium text-sm">
                        {subscription.deliveryWindow}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Address */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Delivery Address
                      </p>
                      <p className="text-sm">{address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <User2 className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Who is this meal for?
                      </p>
                      <p className="font-medium text-sm">
                        {capitalizeFirstLetter(label)}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Instruction */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-1">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Notebook className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">Notes</p>
                      <p className="font-medium text-sm">{customerNotes}</p>
                    </div>
                  </div>
                </div>

                {/* Cancel Subscription Button */}
                {isActive && (
                  <>
                    <Separator />
                    <div className="flex justify-end">
                      <CancelSubscriptionDialog
                        subscriptionId={subscription._id}
                        mealPlanName={subscription.mealPlanName}
                        totalDays={subscription.daysOccurences}
                        daysRemaining={refundEstimate.daysRemaining}
                        estimatedRefund={refundEstimate.estimatedRefund}
                        cancellationFee={refundEstimate.cancellationFee ?? 0}
                        onSuccess={() => navigate("/my-orders")}
                      />
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm mb-32 lg:flex-1 h-full flex flex-col lg:mb-2">
            <CardContent className="p-6">
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-base">
                  Delivery Status{" "}
                  <span className="text-muted-foreground">(per day)</span>
                </h3>

                <div className="space-y-3">
                  {orders.length === 0 ? (
                    <EmptyStateSmallPage
                      icon={Clipboard}
                      title="No Orders Found"
                      description="There are no orders yet. They’ll be generated automatically once the weekly menu is ready."
                    />
                  ) : (
                    visibleOrders.map((order) => {
                      const config = statusConfig[
                        order.status as keyof typeof statusConfig
                      ] || {
                        label: capitalizeFirstLetter(order.status),
                        className: "text-muted-foreground",
                      };

                      return (
                        <div
                          key={order.day}
                          className="flex items-center gap-3 text-sm"
                        >
                          <span
                            className={`mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center ${config.className}`}
                          >
                            ●
                          </span>

                          <p className="text-muted-foreground">
                            Day {order.day} ({order.date}):
                          </p>

                          <p className={`font-medium ${config.className}`}>
                            {config.label}
                          </p>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
              {hasMore && (
                <div className="mt-2">
                  <button
                    className="text-sm text-muted-foreground hover:underline"
                    onClick={() => setShowAll((prev) => !prev)}
                  >
                    {showAll
                      ? `Show less (days 1–${PAGE_SIZE})`
                      : `Show more (days ${PAGE_SIZE + 1}–${orders.length})`}
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
