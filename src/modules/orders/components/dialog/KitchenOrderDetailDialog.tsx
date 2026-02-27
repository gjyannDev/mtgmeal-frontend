import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { DailyKitchenViewTableData } from "@/modules/orders/types/orders.types";
import { capitalizeFirstLetter } from "@/utils/utils";
import { detectNoteType } from "@/modules/orders/utils/orders.utils";
import {
  CalendarIcon,
  ChefHat,
  ClipboardList,
  MapPin,
  Package,
  Timer,
  Truck,
  User2,
} from "lucide-react";

interface KitchenOrderDetailDialogProps {
  order: DailyKitchenViewTableData;
}

const ORDER_STATUS_STYLES: Record<
  string,
  {
    variant: "default" | "secondary" | "destructive" | "outline";
    class: string;
  }
> = {
  scheduled: {
    variant: "outline",
    class: "bg-blue-50 text-blue-700 border-blue-200",
  },
  in_kitchen: {
    variant: "outline",
    class: "bg-orange-50 text-orange-700 border-orange-200",
  },
  prepared: {
    variant: "outline",
    class: "bg-green-50 text-green-700 border-green-200",
  },
  delivered: {
    variant: "outline",
    class: "bg-gray-50 text-gray-700 border-gray-200",
  },
  cancelled: {
    variant: "outline",
    class: "bg-red-50 text-red-700 border-red-200",
  },
};

const NOTE_STYLES = {
  allergy: {
    badge: "bg-orange-50 text-orange-700 ring-orange-200",
    label: "Allergy",
  },
  delivery: {
    badge: "bg-blue-50 text-blue-700 ring-blue-200",
    label: "Delivery",
  },
  general: { badge: "bg-gray-50 text-gray-600 ring-gray-200", label: "Note" },
} as const;

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="shrink-0 mt-0.5">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="font-medium text-sm wrap-break-word">{value}</div>
      </div>
    </div>
  );
}

export function KitchenOrderDetailDialog({
  order,
}: KitchenOrderDetailDialogProps) {
  const statusStyle =
    ORDER_STATUS_STYLES[order.orderStatus] ?? ORDER_STATUS_STYLES.scheduled;

  const noteType = order.customerNotes
    ? detectNoteType(order.customerNotes)
    : null;
  const noteStyle = noteType ? NOTE_STYLES[noteType] : null;

  return (
    <div className="flex flex-col gap-4 mt-4 w-full">
      <div className="space-y-2">
        <h2 className="font-display text-lg">Order Details</h2>
        <Card className="rounded-lg shadow-sm">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col gap-4">
              {/* Customer */}
              <div className="flex items-center gap-3">
                <span className="shrink-0">
                  <User2 className="h-5 w-5 text-muted-foreground" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-medium text-sm">{order.customerName}</p>
                </div>
              </div>

              <Separator />

              {/* Meal Plan & Status */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoRow
                  icon={<ChefHat className="h-5 w-5 text-muted-foreground" />}
                  label="Meal Plan"
                  value={order.mealPlanName}
                />
                <InfoRow
                  icon={<Package className="h-5 w-5 text-muted-foreground" />}
                  label="Status"
                  value={
                    <Badge
                      variant={statusStyle.variant}
                      className={`text-xs font-medium ${statusStyle.class}`}
                    >
                      {capitalizeFirstLetter(order.orderStatus)}
                    </Badge>
                  }
                />
              </div>

              <Separator />

              {/* Delivery Type & Window */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoRow
                  icon={<Truck className="h-5 w-5 text-muted-foreground" />}
                  label="Delivery Type"
                  value={capitalizeFirstLetter(order.deliveryType)}
                />
                <InfoRow
                  icon={<Timer className="h-5 w-5 text-muted-foreground" />}
                  label="Delivery Window"
                  value={
                    order.deliveryWindow ? (
                      <Badge variant="outline" className="text-xs">
                        {order.deliveryWindow}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )
                  }
                />
              </div>

              {/* Delivery Area & Kitchen Date */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoRow
                  icon={<MapPin className="h-5 w-5 text-muted-foreground" />}
                  label="Delivery Area"
                  value={
                    order.deliveryArea || (
                      <span className="text-muted-foreground">—</span>
                    )
                  }
                />
                <InfoRow
                  icon={
                    <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                  }
                  label="Kitchen Date"
                  value={order.kitchenDate}
                />
              </div>

              {/* Delivery Date */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoRow
                  icon={
                    <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                  }
                  label="Delivery Date"
                  value={order.deliveryDate}
                />
              </div>

              <Separator />

              {/* Customer Notes */}
              <InfoRow
                icon={
                  <ClipboardList className="h-5 w-5 text-muted-foreground" />
                }
                label="Customer Notes"
                value={
                  order.customerNotes && noteStyle ? (
                    <span
                      className={`inline-flex flex-wrap items-start gap-1.5 rounded-md px-2 py-1 ring-1 text-xs font-medium ${noteStyle.badge}`}
                    >
                      <span className="font-semibold shrink-0">
                        [{noteStyle.label}]
                      </span>
                      <span className="wrap-break-word">
                        {order.customerNotes}
                      </span>
                    </span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )
                }
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
