import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Mail,
  Calendar,
  Activity,
  UtensilsCrossed,
  Flame,
  Hash,
  CalendarRange,
  CalendarClock,
  Repeat,
  Truck,
  Clock,
} from "lucide-react";
import type { SubscriptionWithUser } from "@/modules/orders/types/orders.types";
import { toISODate } from "@/utils/date.utils";

interface CustomerDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  customer: SubscriptionWithUser | null;
}

export function CustomerDetailsDialog({
  open,
  onClose,
  customer,
}: CustomerDetailsDialogProps) {
  if (!customer) return null;

  const user = typeof customer.userId === "object" ? customer.userId : null;
  const statusVariant =
    customer.subscriptionStatus === "active"
      ? "default"
      : customer.subscriptionStatus === "cancelled"
        ? "destructive"
        : "secondary";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto scroll-area space-y-24">
        <DialogHeader>
          <DialogTitle>Customer & Subscription Details</DialogTitle>
          <DialogDescription>
            Detailed information about the customer and their subscription
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-24">
          {/* Customer Information Card */}
          <Card className="rounded-lg shadow-sm">
            <CardContent className="p-24">
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold mb-2">
                  Customer Information
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Mail className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium text-sm">
                        {user?.isAnonymized
                          ? "Deleted User"
                          : user?.email || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Member Since
                      </p>
                      <p className="font-medium text-sm">
                        {user?.createdAt ? toISODate(user.createdAt) : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Details Card */}
          <Card className="rounded-lg shadow-sm">
            <CardContent className="p-24">
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold mb-2">
                  Subscription Details
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Activity className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge variant={statusVariant} className="mt-1">
                        {customer.subscriptionStatus}
                      </Badge>
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <UtensilsCrossed className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">Meal Plan</p>
                      <p className="font-medium text-sm">
                        {customer.mealPlanName}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Flame className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">Calories</p>
                      <p className="font-medium text-sm">
                        {customer.calories} kcal
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Hash className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">Quantity</p>
                      <p className="font-medium text-sm">{customer.quantity}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Repeat className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Days Occurrences
                      </p>
                      <p className="font-medium text-sm">
                        {customer.daysOccurences} days
                      </p>
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <CalendarRange className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Start Date
                      </p>
                      <p className="font-medium text-sm">
                        {toISODate(customer.startDate)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <CalendarClock className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">End Date</p>
                      <p className="font-medium text-sm">
                        {toISODate(customer.endDate)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">
                      <Truck className="h-5 w-5 text-muted-foreground" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Delivery Type
                      </p>
                      <p className="font-medium text-sm capitalize">
                        {customer.deliveryType}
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
                      <p className="font-medium text-sm uppercase">
                        {customer.deliveryWindow}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Schedule Card */}
          <Card className="rounded-lg shadow-sm">
            <CardContent className="p-6 flex flex-col gap-6">
              <h3 className="text-xl font-semibold">
                Delivery & Kitchen Schedule
              </h3>

              {/* Delivery Dates */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Delivery Dates ({customer.deliveryDates.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {customer.deliveryDates.map((date, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {toISODate(date)}
                    </span>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Kitchen Dates */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Kitchen Dates ({customer.kitchenDates.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {customer.kitchenDates.map((date, i) => (
                    <span
                      key={i}
                      className="bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {toISODate(date)}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
