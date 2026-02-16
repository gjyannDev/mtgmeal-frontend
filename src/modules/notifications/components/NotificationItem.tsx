import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription } from "@/components/ui/item";
import { cn } from "@/lib/utils";
import type { NotificationItemParams } from "@/modules/notifications/types/notification.types";
import {
  formatRelativeTime,
  getNotificationIcon,
  getPriorityClassName,
  getPriorityClassNameIcon,
} from "@/modules/notifications/utils/notification.utils";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useMarkAsRead } from "@/modules/notifications/queries/notification.queries";
import { notificationKeys } from "@/modules/notifications/queries/notification.keys";

export default function NotificationItem({
  notification,
  onClick,
}: NotificationItemParams) {
  const Icon = getNotificationIcon(notification.category);
  const isUnread = notification.status === "unread";
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: markAsRead } = useMarkAsRead();

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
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
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="font-semibold text-sm line-clamp-1 flex-1 flex items-center gap-1.5">
                {notification.title}
                {isUnread && (
                  <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />
                )}
              </h4>
              <span className="text-xs text-gray-500 whitespace-nowrap shrink-0">
                {formatRelativeTime(notification.createdAt)}
              </span>
            </div>
            <ItemDescription className="text-sm text-gray-600 mb-2">
              {notification.message}
            </ItemDescription>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 capitalize">
                  {notification.category}
                </span>
                {notification.priority !== "good" &&
                  notification.priority !== "low" && (
                    <Badge
                      className={cn(
                        "text-xs px-2 py-0.5 rounded-full capitalize",
                        getPriorityClassName(notification.priority),
                      )}
                    >
                      {notification.priority}
                    </Badge>
                  )}
              </div>
              {notification.actionUrl && notification.actionLabel && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleActionClick}
                  className="h-7 px-2 text-xs gap-1"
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
