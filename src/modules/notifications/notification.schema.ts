import { StockAlertCategoryEnum } from "@/modules/inventory/types/inventory.types";
import {
  NotificationCategory,
  NotificationPriority,
  NotificationRecipientType,
  NotificationStatus,
} from "@/modules/notifications/types/notification.types";
import { ObjectIdStringSchema } from "@/schema/common.schema";
import z from "zod";

export const NotificationCategoryEnum = [
  NotificationCategory.Stock,
  NotificationCategory.Subscription,
  NotificationCategory.Order,
  NotificationCategory.Payment,
  NotificationCategory.System,
] as const;

export const NotificationPriorityEnum = [
  NotificationPriority.Critical,
  NotificationPriority.High,
  NotificationPriority.Medium,
  NotificationPriority.Low,
  NotificationPriority.Good,
] as const;

export const NotificationStatusEnum = [
  NotificationStatus.Unread,
  NotificationStatus.Read,
  NotificationStatus.Dismissed,
] as const;

export const NotificationRecipientTypeEnum = [
  NotificationRecipientType.Admin,
  NotificationRecipientType.Rider,
  NotificationRecipientType.Customer,
  NotificationRecipientType.AllAdmins,
] as const;

// Stock Notification Metadata Schema
export const StockNotificationMetadataSchema = z.object({
  itemId: z.string(),
  itemName: z.string(),
  currentStock: z.number(),
  recommendedOrder: z.number(),
  shortage: z.number(),
  daysUntilStockout: z.number(),
  twoWeekDemand: z.number().optional(),
  safetyBuffer: z.number().optional(),
  totalNeeded: z.number().optional(),
  ordersAffected: z.number().optional(),
  unit: z.string().optional(),
  previousPriority: z.string().optional(), // Priority from last check — used to show escalation
});

// Subscription Notification Metadata Schema
export const SubscriptionNotificationMetadataSchema = z.object({
  customerId: z.string(),
  customerName: z.string(),
  customerEmail: z.string(),
  subscriptionType: z.string(),
  startDate: z.string(),
  reason: z.string().optional(),
});

// Order Notification Metadata Schema
export const OrderNotificationMetadataSchema = z.object({
  orderId: z.string(),
  orderNumber: z.string(),
  customerName: z.string(),
  totalAmount: z.number(),
  status: z.string(),
  deliveryDate: z.string().optional(),
});

// Payment Notification Metadata Schema
export const PaymentNotificationMetadataSchema = z.object({
  paymentId: z.string(),
  orderId: z.string().optional(),
  amount: z.number(),
  paymentMethod: z.string(),
  status: z.string(),
  transactionId: z.string().optional(),
});

// Base Notification Schema
export const NotificationSchema = z.object({
  category: z.enum(NotificationCategoryEnum),
  type: z.string().min(1, "Type is required"),
  priority: z.enum(NotificationPriorityEnum),
  status: z.enum(NotificationStatusEnum),
  recipientType: z.enum(NotificationRecipientTypeEnum),
  recipientId: ObjectIdStringSchema.optional(),
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  metadata: z.record(z.string(), z.any()).default({}),
  actionUrl: z.string().optional(),
  actionLabel: z.string().optional(),
  expiresAt: z.string().optional(),
});

// Create Notification DTO Schema
export const CreateNotificationDtoSchema = NotificationSchema;

// Update Notification DTO Schema
export const UpdateNotificationDtoSchema = NotificationSchema.partial();

// Notification Returned Schema (from API)
export const NotificationReturnedSchema = NotificationSchema.extend({
  _id: z.string(),
  readAt: z.string().nullable().optional(),
  dismissedAt: z.string().nullable().optional(),
  lastAlertedAt: z.string().nullable().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// Paginated Notifications Schema
export const PaginatedNotificationSchema = z.object({
  rows: z.array(NotificationReturnedSchema),
  totalCount: z.number(),
});

// Notification Filters Schema (for query params)
export const NotificationFiltersSchema = z.object({
  status: z.enum(NotificationStatusEnum).optional(),
  category: z.enum(NotificationCategoryEnum).optional(),
  priority: z.enum(NotificationPriorityEnum).optional(),
  pageIndex: z.number().default(0).optional(),
  pageSize: z.number().default(10).optional(),
});

export const NotificationFiltlerFormSchema = NotificationFiltersSchema.pick({
  status: true,
  category: true,
  priority: true,
  pageSize: true,
});

// Unread Count Response Schema
export const UnreadCountSchema = z.object({
  count: z.number(),
});

// Mark as Read Request Schema
export const MarkAsReadRequestSchema = z.object({
  notificationIds: z.array(z.string()).min(1, "At least one ID required"),
});

// SSE Message Schemas
export const SSEConnectedMessageSchema = z.object({
  type: z.literal("connected"),
  message: z.string(),
  timestamp: z.string(),
});

export const SSENotificationMessageSchema = z.object({
  type: z.literal("notification"),
  data: NotificationReturnedSchema,
});

export const SSEMessageSchema = z.union([
  SSEConnectedMessageSchema,
  SSENotificationMessageSchema,
]);

export const StockAlertSummarySchema = z.object({
  outOfStockCount: z.number(),
  lowStockCount: z.number(),
  reorderNeededCount: z.number(),
  adequateCount: z.number(),
  totalItems: z.number(),
});

export const StockAlertItemSchema = z.object({
  itemId: z.string(),
  itemName: z.string(),
  unit: z.string(),
  currentStock: z.number(),
  twoWeekDemand: z.number(),
  ordersAffected: z.number(),
  safetyBuffer: z.number(),
  totalNeeded: z.number(),
  shortage: z.number(),
  recommendedOrder: z.number(),
  priority: z.enum(NotificationPriorityEnum),
  daysUntilStockout: z.number(),
  needsReorder: z.boolean(),
  stockPercentage: z.number(),
  remark: z.string(), // Human-readable display string matching StockAlertCategoryEnum values
});

export const StockAlertTableResponseSchema = z.object({
  rows: z.array(StockAlertItemSchema),
  totalCount: z.number(),
});

// Type Exports
export type NotificationFormValues = z.infer<typeof NotificationSchema>;
export type NotificationValueTypes = z.infer<typeof NotificationReturnedSchema>;
export type CreateNotificationDto = z.output<
  typeof CreateNotificationDtoSchema
>;
export type UpdateNotificationDto = z.output<
  typeof UpdateNotificationDtoSchema
>;
export type NotificationReturnedData = z.infer<
  typeof NotificationReturnedSchema
>;
export type NotificationRawData = z.infer<typeof NotificationReturnedSchema>;
export type NotificationTableData = z.infer<typeof NotificationReturnedSchema>;
export type PaginatedNotificationResponse = z.infer<
  typeof PaginatedNotificationSchema
>;
export type NotificationFiltersTableValue = z.infer<
  typeof NotificationFiltersSchema
>;
export type UnreadCountData = z.infer<typeof UnreadCountSchema>;
export type MarkAsReadRequest = z.infer<typeof MarkAsReadRequestSchema>;
export type SSEMessage = z.infer<typeof SSEMessageSchema>;
export type SSEConnectedMessage = z.infer<typeof SSEConnectedMessageSchema>;
export type SSENotificationMessage = z.infer<
  typeof SSENotificationMessageSchema
>;

// Metadata Type Exports
export type StockNotificationMetadata = z.infer<
  typeof StockNotificationMetadataSchema
>;
export type SubscriptionNotificationMetadata = z.infer<
  typeof SubscriptionNotificationMetadataSchema
>;
export type OrderNotificationMetadata = z.infer<
  typeof OrderNotificationMetadataSchema
>;
export type PaymentNotificationMetadata = z.infer<
  typeof PaymentNotificationMetadataSchema
>;
export type StockAlertSummary = z.infer<typeof StockAlertSummarySchema>;
export type StockAlertTableData = z.infer<typeof StockAlertItemSchema>;
export type StockAlertSummaryResponse = z.infer<typeof StockAlertSummarySchema>;
export type PaginatedAlertStockTableResponse = z.infer<
  typeof StockAlertTableResponseSchema
>;

// Type Guard Helpers
export function isStockNotification(
  notification: NotificationReturnedData,
): notification is NotificationReturnedData & {
  metadata: StockNotificationMetadata;
} {
  return notification.category === NotificationCategory.Stock;
}

export function isSubscriptionNotification(
  notification: NotificationReturnedData,
): notification is NotificationReturnedData & {
  metadata: SubscriptionNotificationMetadata;
} {
  return notification.category === NotificationCategory.Subscription;
}

export function isOrderNotification(
  notification: NotificationReturnedData,
): notification is NotificationReturnedData & {
  metadata: OrderNotificationMetadata;
} {
  return notification.category === NotificationCategory.Order;
}

export function isPaymentNotification(
  notification: NotificationReturnedData,
): notification is NotificationReturnedData & {
  metadata: PaymentNotificationMetadata;
} {
  return notification.category === NotificationCategory.Payment;
}
