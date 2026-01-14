import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { NotificationValueTypes } from "@/modules/notifications/notification.schema";
import {
  formatRelativeTime,
  getPriorityClassName,
} from "@/modules/notifications/utils/notification.utils";
import { X } from "lucide-react";

export default function NotificationItem({
  notification,
  onClick,
  onDismiss,
}: {
  notification: NotificationValueTypes;
  onClick: () => void;
  onDismiss: (e: React.MouseEvent) => void;
}) {
  // const icon = getCategoryIcon(notification.category);
  const priorityColor = getPriorityClassName(notification.priority);
  const isUnread = notification.status === "unread";

  return (
    <div
      onClick={onClick}
      className={cn(
        "p-4 cursor-pointer transition-all hover:bg-gray-50 relative",
        isUnread && "bg-blue-50/50"
      )}
    >
      {/* Priority indicator */}
      <div
        className={cn("absolute left-0 top-0 bottom-0 w-1", priorityColor)}
      />

      <div className="flex gap-3 pl-2">
        {/* Icon */}
        <div
          className={cn(
            "mt-1 p-2 rounded-full h-fit",
            `bg-${priorityColor.split("-")[1]}-100`
          )}
        >
          {/* {icon} */}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-sm line-clamp-1">
                  {notification.title}
                </h4>
                {isUnread && (
                  <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {notification.message}
              </p>

              {/* Metadata badges */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-gray-500">
                  {formatRelativeTime(notification.createdAt)}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 capitalize">
                  {notification.category}
                </span>
                {notification.priority !== "good" &&
                  notification.priority !== "low" && (
                    <span
                      className={cn(
                        "text-xs px-2 py-0.5 rounded-full capitalize",
                        getPriorityClassName(notification.priority)
                      )}
                    >
                      {notification.priority}
                    </span>
                  )}
              </div>

              {/* Action button */}
              {notification.actionUrl && (
                <Button
                  variant="link"
                  size="sm"
                  className="p-0 h-auto mt-2 text-xs"
                >
                  {notification.actionLabel || "View Details"} →
                </Button>
              )}
            </div>

            {/* Dismiss button */}
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 shrink-0"
              onClick={onDismiss}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
