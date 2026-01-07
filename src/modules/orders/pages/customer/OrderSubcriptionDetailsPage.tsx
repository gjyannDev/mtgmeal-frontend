import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Truck,
  Clock,
  Package,
  Circle,
  Notebook,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import { useSubscriptionStore } from "@/modules/orders/stores/orders.store";
import { formatAddress, formatDeliveryType } from "@/utils/utils";
import type { OrderStatusEnum } from "@/modules/orders/types/orders.types";
import { useGetOrderSubscription } from "@/modules/orders/queries/orders.queries";
import { transformOrdersSubscriptionData } from "@/modules/orders/utils/orders.utils";

const statusConfig: Record<
  (typeof OrderStatusEnum)[keyof typeof OrderStatusEnum],
  { label: string; className: string }
> = {
  scheduled: {
    label: "Scheduled",
    className: "text-muted-foreground",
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
  const { subscription } = useSubscriptionStore();

  const { data: ordersData } = useGetOrderSubscription(id ?? "");
  const orders = ordersData ? transformOrdersSubscriptionData(ordersData) : [];

  const tx = subscription?.saleTransactionId;
  const address =
    typeof tx === "string"
      ? "Not populated"
      : formatAddress(tx?.metadata?.address) ?? "No Address";

  if (!subscription) return null;

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="flex items-center gap-12">
          <Link
            to="/my-orders"
            className="rounded-xl hover:bg-muted transition"
          >
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="font-display text-2xl">
              {subscription.mealPlanName}
            </h1>
          </div>
        </div>
        <div className="mt-16">
          <h2 className="font-display text-lg">Subscription Details</h2>
          <p className="font-body text-muted-foreground text-sm">
            View your current plan, delivery preferences, and renewal
            information at a glance.
          </p>
        </div>
        {/* Details Card */}
        <div className="flex flex-col gap-24 mt-32">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-6">
              {/* Plan */}
              <div className="flex items-center gap-3">
                <span className="shrink-0">
                  <Package className="h-5 w-5 text-muted-foreground" />
                </span>
                <div className="w-full">
                  <p className="text-sm text-muted-foreground">Meal Plan</p>
                  <div className="flex flex-row justify-between">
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

              {/* Delivery Info */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-muted-foreground" />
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
                  <Clock className="h-5 w-5 text-muted-foreground" />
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

              {/* Delivery Instruction */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <span className="shrink-0">
                    <Truck className="h-5 w-5 text-muted-foreground" />
                  </span>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Delivery Address
                    </p>
                    <p className="font-body text-sm">{address}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Notebook className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Delivery Instruction
                    </p>
                    <p className="font-medium text-sm">Coming Soon</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm mb-32">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-display text-base">
                Delivery Status{" "}
                <span className="text-muted-foreground">(per day)</span>
              </h3>

              <div className="space-y-3">
                {orders.map((order) => {
                  const config =
                    statusConfig[order.status as keyof typeof statusConfig];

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
                })}
              </div>

              <button className="text-sm text-muted-foreground hover:underline">
                Show more
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
