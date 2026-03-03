import { iconMap } from "@/modules/inventory/utils/inventory.utils";
import type { NotificationValueTypes } from "@/modules/notifications/notification.schema";
import type { NotificationCategoryType } from "@/modules/notifications/types/notification.types";
import type { LucideIcon } from "lucide-react";
import { toast } from "sonner";

// Show toast notification with appropriate styling
export const showNotificationToast = (notification: NotificationValueTypes) => {
  const icon = getPriorityIcon(notification.priority);

  toast(notification.title, {
    description: notification.message,
    icon: icon,
    duration: notification.priority === "critical" ? 10000 : 5000,
    action: notification.actionUrl
      ? {
          label: notification.actionLabel || "View",
          onClick: () => {
            window.location.href = notification.actionUrl!;
          },
        }
      : undefined,
    className: getPriorityClassName(notification.priority),
  });
};

// Show browser notification (if permission granted)
export const showBrowserNotification = async (
  notification: NotificationValueTypes,
) => {
  if (!("Notification" in window)) {
    return;
  }

  // Request permission if not granted
  if (Notification.permission === "default") {
    await Notification.requestPermission();
  }

  // Show notification if permission granted
  if (Notification.permission === "granted") {
    const browserNotification = new Notification(notification.title, {
      body: notification.message,
      icon: "/logo.png", // Your app logo
      badge: "/badge.png", // Small icon
      tag: notification._id, // Prevent duplicates
      requireInteraction: notification.priority === "critical",
    });

    browserNotification.onclick = () => {
      window.focus();
      if (notification.actionUrl) {
        window.location.href = notification.actionUrl;
      }
      browserNotification.close();
    };
  }
};

// Play notification sound
export const playNotificationSound = () => {
  try {
    const audio = new Audio("/notification.mp3");
    audio.volume = 0.5;
    audio.play().catch((err) => {
      console.log("Could not play sound:", err);
    });
  } catch (error: unknown) {
    // Ignore
    console.error(`Faild to play sound: ${error}`);
  }
};

// Get icon based on priority
export const getPriorityIcon = (priority: string) => {
  switch (priority) {
    case "critical":
      return "🚨";
    case "high":
      return "⚠️";
    case "medium":
      return "ℹ️";
    case "low":
      return "📌";
    default:
      return "✅";
  }
};

// Get toast className based on priority
export const getPriorityClassName = (priority: string) => {
  switch (priority) {
    case "critical":
      return "border-l-4 border-red-500";
    case "high":
      return "border-l-4 border-orange-500";
    case "medium":
      return "border-l-4 border-yellow-500";
    default:
      return "border-l-4 border-blue-500";
  }
};

export const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString();
};

export const getPriorityClassNameIcon = (priority: string) => {
  switch (priority) {
    case "critical":
      return "text-red-500";
    case "high":
      return "text-orange-500";
    case "medium":
      return "text-yellow-500";
    default:
      return "text-blue-500";
  }
};

export const getNotificationIcon = (
  priority: NotificationCategoryType,
): LucideIcon => {
  return iconMap[priority] ?? iconMap.system;
};
