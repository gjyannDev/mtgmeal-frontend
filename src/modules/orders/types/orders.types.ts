import type {
  AggregatedIngredientsSchema,
  CancellationRequestSchema,
  CreateCancellationRequestSchema,
  DeliveredOrderSchema,
  DKVOrdersTableResponseSchema,
  DKVTableFilterSchema,
  GetCustomerSubscriptionSchema,
  OnHoldOrderSchema,
  OrderReturnedSchema,
  OrderSchema,
  OrdersSubscriptionSchema,
  PaginatedCancellationRequestSchema,
  PaginatedDeliveredOrderSchema,
  PaginatedOnHoldOrderSchema,
  PaginatedOrderSchema,
  PaginatedSubscriptionSchema,
  ProcessCancellationRequestSchema,
  SubscriptionReturnedSchema,
  SubscriptionSchema,
  SubscriptionsWithUserResponseSchema,
  SubscriptionWithUserSchema,
  UpdateOrderDtoSchema,
  UpdateSubscriptionDtoSchema,
  UserPopulatedSchema,
} from "@/modules/orders/orders.schema";
import type z from "zod";

export type DailyKitchenViewTableData = {
  id: string;
  customerName: string;
  mealPlanName: string;
  orderStatus: string;
  deliveryType: string;
  deliveryWindow: string;
  kitchenDate: string;
  deliveryDate: string;
  deliveryArea: string;
  customerNotes: string;
};

export type DKVOrdersTableFilterValue = {
  kitchenDate?: string;
  deliveryArea?: string;
  deliveryWindow?: string;
  customerNotes?: string;
  pageIndex: number;
  pageSize: number;
};

export type OrdersRawData = {
  _id: string;
  saleTransactionId: {
    _id: string;
    customerName: string | null;
  };
  mealPlanName: string;
  orderStatus: string;
  deliveryType: string;
  deliveryWindow: string;
  deliveryDate: string;
  kitchenDate: string;
  deliveryArea: string;
  createdAt: string;
  updatedAt: string;
};

export const OrderStatusEnum = {
  Scheduled: "scheduled",
  InKitchen: "in_kitchen",
  Prepared: "prepared",
  Delivered: "delivered",
  Cancelled: "cancelled",
} as const;

//Orders Types
export type PaginatedOrderTableResponse = z.infer<typeof PaginatedOrderSchema>;
export type DKVOrdersTableResponse = z.infer<
  typeof DKVOrdersTableResponseSchema
>;
export type OrderRawData = z.infer<typeof OrderReturnedSchema>;
export type OrderTableData = z.infer<typeof OrderReturnedSchema>;
export type OrderFormValues = z.infer<typeof OrderSchema>;
export type CreateOrderDto = z.output<typeof OrderSchema>;
export type UpdateOrderDto = z.output<typeof UpdateOrderDtoSchema>;
export type OrderReturnedData = z.infer<typeof OrderReturnedSchema>;
export type DKVTableFilterValueTypes = z.infer<typeof DKVTableFilterSchema>;
export type OrdersSubscriptionReturnedRes = z.infer<
  typeof OrdersSubscriptionSchema
>;
export type AggregatedIngredientsResponse = z.infer<
  typeof AggregatedIngredientsSchema
>;

//Subscription Types
export type PaginatedSubscriptionTableResponse = z.infer<
  typeof PaginatedSubscriptionSchema
>;
export type SubscriptionRawData = z.infer<typeof SubscriptionReturnedSchema>;
export type SubscriptionTableData = z.infer<typeof SubscriptionReturnedSchema>;
export type SubscriptionFormValues = z.infer<typeof SubscriptionSchema>;
export type CreateSubscriptionDto = z.output<typeof SubscriptionSchema>;
export type UpdateSubscriptionDto = z.output<
  typeof UpdateSubscriptionDtoSchema
>;
export type SubscriptionReturnedData = z.infer<
  typeof SubscriptionReturnedSchema
>;
export type GetCustomerSubscriptionReturnedRes = z.infer<
  typeof GetCustomerSubscriptionSchema
>;
export type SubscriptionValueType = z.infer<
  typeof GetCustomerSubscriptionSchema
>;
export type SubscriptionWithUser = z.infer<typeof SubscriptionWithUserSchema>;
export type SubscriptionsWithUserResponse = z.infer<
  typeof SubscriptionsWithUserResponseSchema
>;
export type UserPopulated = z.infer<typeof UserPopulatedSchema>;

export interface TransformedOrder {
  day: number;
  date: string;
  status: string;
}

// Cancellation Request Types
export type CancellationRequestData = z.infer<typeof CancellationRequestSchema>;
export type PaginatedCancellationRequestResponse = z.infer<
  typeof PaginatedCancellationRequestSchema
>;
export type CreateCancellationRequestDto = z.infer<
  typeof CreateCancellationRequestSchema
>;
export type ProcessCancellationRequestDto = z.infer<
  typeof ProcessCancellationRequestSchema
>;

// Delivered Order Types
export type DeliveredOrderData = z.infer<typeof DeliveredOrderSchema>;
export type PaginatedDeliveredOrderResponse = z.infer<
  typeof PaginatedDeliveredOrderSchema
>;

// Filter types for admin orders
export type CancellationRequestsFilterValue = {
  status?: string;
  pageIndex: number;
  pageSize: number;
};

export type DeliveredOrdersFilterValue = {
  deliveryArea?: string;
  deliveryWindow?: string;
  startDate?: string;
  endDate?: string;
  pageIndex: number;
  pageSize: number;
};

export type WeeklySubscriptionCount = {
  weekStart: string;
  count: number;
};

export type NoteType = "allergy" | "delivery" | "general";

// On-Hold Order Types
export type OnHoldOrderData = z.infer<typeof OnHoldOrderSchema>;
export type PaginatedOnHoldOrderResponse = z.infer<
  typeof PaginatedOnHoldOrderSchema
>;

export type OnHoldOrdersFilterValue = {
  deliveryArea?: string;
  deliveryWindow?: string;
  pageIndex: number;
  pageSize: number;
};
