import type {
  NotificationFiltlerFormSchema,
  NotificationValueTypes,
} from "@/modules/notifications/notification.schema";
import type z from "zod";

export const NotificationCategory = {
  Stock: "stock",
  Subscription: "subscription",
  Order: "order",
  Payment: "payment",
  System: "system",
};

export const NotificationPriority = {
  Critical: "critical", // Immediate action needed (0-2 days stock)
  High: "high", // Order this week (won't cover 2 weeks)
  Medium: "medium", // Monitor closely (barely covers 2 weeks)
  Low: "low",
  Good: "good", // Sufficient stock (no action needed)
};

export const NotificationStatus = {
  Unread: "unread",
  Read: "read",
  Dismissed: "dismissed",
};

export const NotificationRecipientType = {
  Admin: "admin",
  Rider: "rider",
  Customer: "customer",
  AllAdmins: "all_admins",
};

export const NotificationType = {
  TwoWeekForecast: "two_week_forecast", // Stock won't cover next 2 weeks
  Critical: "critical", // Stock critically low (can't fulfill current orders)
};

export type NotificationItemParams = {
  notification: NotificationValueTypes;
  onClick: () => void;
};

export type NotificationCategoryType =
  (typeof NotificationCategory)[keyof typeof NotificationCategory];

export type NotificationFiltlerFormValues = z.input<
  typeof NotificationFiltlerFormSchema
>;
