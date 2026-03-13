import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription } from "@/components/ui/item";
import { cn } from "@/lib/utils";
import type { NotificationItemParams } from "@/modules/notifications/types/notification.types";
import { useAuthUser } from "@/modules/user/queries/user.queries";
import {
  formatRelativeTime,
  getNotificationIcon,
  getPriorityClassName,
  getPriorityClassNameIcon,
} from "@/modules/notifications/utils/notification.utils";
import { useNavigate } from "react-router-dom";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useMarkAsRead } from "@/modules/notifications/queries/notification.queries";
import { notificationKeys } from "@/modules/notifications/queries/notification.keys";
import { isStockNotification } from "@/modules/notifications/notification.schema";

const CATEGORY_LABELS: Record<string, string> = {
  stock: "Inventory",
  subscription: "Subscription",
  order: "Order",
  payment: "Payment",
  system: "System",
  delivery: "Delivery",
};

const PRIORITY_BADGE_STYLE: Record<string, string> = {
  critical: "bg-red-100 text-red-700 border-red-200",
  high: "bg-orange-100 text-orange-700 border-orange-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low: "bg-blue-100 text-blue-700 border-blue-200",
};

export default function NotificationItem({
  notification,
  onClick,
}: NotificationItemParams) {
  const Icon = getNotificationIcon(notification.category);
  const isUnread = notification.status === "unread";
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: authUser } = useAuthUser();

  const { mutate: markAsRead } = useMarkAsRead();

  const isStock = isStockNotification(notification);
  const stockMeta = isStock ? notification.metadata : null;
  const isEscalated =
    isStock &&
    stockMeta?.previousPriority &&
    stockMeta.previousPriority !== notification.priority;

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (notification.actionUrl) {
      // Transform /admin/ URLs to /kitchen/ for kitchen users
      let targetUrl = notification.actionUrl;
      if (authUser?.role === "kitchen" && targetUrl.includes("/admin/")) {
        targetUrl = targetUrl.replace("/admin/", "/kitchen/");
      }
      navigate(targetUrl);
    }

    if (notification.status === "unread") {
      markAsRead(notification._id, {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: notificationKeys.notifications.unreadCount(),
          });
        },
      });
    }
  };

  return (
    <Item
      variant="outline"
      className="py-3 px-4 border-b border-t-0 border-l-0 border-r-0 border-gray-200 rounded-none hover:bg-gray-50 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <ItemContent className="w-full">
        <div className="flex gap-3">
          <div className="shrink-0">
            <Icon
              className={cn(
                "h-5 w-5 mt-0.5",
                getPriorityClassNameIcon(notification.priority),
              )}
            />
          </div>
          <div className="flex-1 min-w-0">
            {/* Title row */}
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="font-semibold text-sm line-clamp-1 flex-1 flex items-center gap-1.5">
                {notification.title}
                {isUnread && (
                  <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />
                )}
              </h4>
              <span className="text-xs text-gray-500 whitespace-nowrap shrink-0">
                {formatRelativeTime(
                  notification.lastAlertedAt ?? notification.createdAt,
                )}
              </span>
            </div>

            {/* Message */}
            <ItemDescription className="text-sm text-gray-600 mb-2">
              {notification.message}
            </ItemDescription>

            {/* Stock detail row */}
            {isStock && stockMeta && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mb-2 bg-gray-50 rounded px-2 py-1.5">
                <span>
                  Stock:{" "}
                  <span className="font-medium text-gray-700">
                    {stockMeta.currentStock} {stockMeta.unit}
                  </span>
                </span>
                {stockMeta.twoWeekDemand != null &&
                  stockMeta.twoWeekDemand > 0 && (
                    <span>
                      2-wk demand:{" "}
                      <span className="font-medium text-gray-700">
                        {stockMeta.twoWeekDemand} {stockMeta.unit}
                      </span>
                    </span>
                  )}
                {stockMeta.recommendedOrder > 0 && (
                  <span>
                    Order:{" "}
                    <span className="font-medium text-orange-600">
                      {stockMeta.recommendedOrder} {stockMeta.unit}
                    </span>
                  </span>
                )}
                {stockMeta.daysUntilStockout != null &&
                  stockMeta.daysUntilStockout < 999 && (
                    <span>
                      Days left:{" "}
                      <span
                        className={cn(
                          "font-medium",
                          stockMeta.daysUntilStockout <= 3
                            ? "text-red-600"
                            : "text-gray-700",
                        )}
                      >
                        {stockMeta.daysUntilStockout}d
                      </span>
                    </span>
                  )}
              </div>
            )}

            {/* Footer row */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-gray-500">
                  {CATEGORY_LABELS[notification.category] ??
                    notification.category}
                </span>

                {/* Priority badge for all non-good levels */}
                {notification.priority !== "good" && (
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full capitalize",
                      getPriorityClassName(notification.priority),
                      PRIORITY_BADGE_STYLE[notification.priority] ?? "",
                    )}
                  >
                    {notification.priority}
                  </Badge>
                )}

                {/* Escalation indicator */}
                {isEscalated && (
                  <Badge
                    variant="outline"
                    className="text-xs px-2 py-0.5 rounded-full text-red-600 border-red-200 bg-red-50 flex items-center gap-1"
                  >
                    <TrendingUp className="h-3 w-3" />
                    Escalated
                  </Badge>
                )}
              </div>

              {notification.actionUrl && notification.actionLabel && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleActionClick}
                  className="h-7 px-2 text-xs gap-1 shrink-0"
                >
                  {notification.actionLabel}
                  <ArrowRight className="h-3 w-3" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </ItemContent>
    </Item>
  );
}
