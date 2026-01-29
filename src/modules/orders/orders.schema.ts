import { OrderStatusEnum } from "@/modules/orders/types/orders.types";
import { AddressSchema, ObjectIdStringSchema } from "@/schema/common.schema";
import z from "zod";

export const SubscriptionStatusEnum = {
  Active: "active",
  Cancelled: "cancelled",
  Completed: "completed",
} as const;

export const DKVTableFilterSchema = z.object({
  kitchenDate: z
    .string()
    .min(1, "Please choose a start date.")
    .refine(
      (value) =>
        /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}$/.test(
          value,
        ),
      {
        message:
          "Invalid date format. Use Month DD, YYYY (e.g. November 13, 2025).",
      },
    )
    .refine((value) => !isNaN(Date.parse(value)), {
      message: "Please enter a valid date.",
    }),
  deliveryWindow: z.string().optional(),
  deliveryArea: z.string().optional(),
});

// Order ingredient snapshot
export const OrderMealIngredientSchema = z.object({
  ingredientId: ObjectIdStringSchema,
  ingredientName: z.string(),
  quantity: z
    .number()
    .nonnegative({ message: "Quantity must be non-negative" }),
  unit: z.string(),
});

// Meal snapshot stored on order
export const OrderMealSnapshotSchema = z.object({
  mealId: ObjectIdStringSchema,
  mealName: z.string(),
  mealCategoryId: ObjectIdStringSchema,
  nutritional: z
    .object({
      calories: z.number().default(0),
      protein: z.number().default(0),
      carbs: z.number().default(0),
      fats: z.number().default(0),
    })
    .optional(),
  ingredients: z.array(OrderMealIngredientSchema).default([]),
});

// Meal entry in the order
export const OrderMealSchema = z.object({
  // If you have MenuSlots enum on the frontend, replace the next line with z.enum([...])
  slot: z.string(),
  snapshot: OrderMealSnapshotSchema,
});

export const OrderSchema = z.object({
  userId: ObjectIdStringSchema,
  subscriptionId: ObjectIdStringSchema,
  saleTransactionId: ObjectIdStringSchema,
  mealPlanName: z.string(),
  deliveryDate: z.string(),
  deliveryWindow: z.string(),
  deliveryType: z.string(),
  deliveryArea: z.string(),
  orderStatus: z.enum([
    OrderStatusEnum.Scheduled,
    OrderStatusEnum.Delivered,
    OrderStatusEnum.Cancelled,
  ]),
  amount: z.number().nonnegative({ message: "Amount cannot be negative" }),
  paymentIntentId: z.string(),
  kitchenDate: z.string(),
  meals: z.array(OrderMealSchema).default([]),
});

export const SaleTransactionPopulatedOrderSchema = z.object({
  _id: ObjectIdStringSchema,
  customerName: z.string().optional(),
});

export const SaleTransactionPopulatedSubSchema = z.object({
  _id: ObjectIdStringSchema,
  metadata: z.object({
    label: z.string(),
    address: AddressSchema,
  }),
});

export const UpdateOrderDtoSchema = OrderSchema.partial();

export const OrderReturnedSchema = OrderSchema.extend({
  saleTransactionId: z.union([
    ObjectIdStringSchema,
    SaleTransactionPopulatedOrderSchema,
  ]),
  _id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const PaginatedOrderSchema = z.object({
  rows: z.array(OrderReturnedSchema),
  totalCount: z.number(),
});

export const AggregatedIngredientsSchema = z.object({
  ingredientId: z.string(),
  ingredientName: z.string(),
  requiredQuantity: z.number(),
  unit: z.string(),
});

export const PaginatedAggregatedIngredientsSchema = z.object({
  rows: z.array(AggregatedIngredientsSchema),
  totalCount: z.number(),
});

export const DKVOrdersTableResponseSchema = z.object({
  ordersData: PaginatedOrderSchema,
  aggregatedIngredientsData: PaginatedAggregatedIngredientsSchema,
});

export const OrdersSubscriptionSchema = OrderReturnedSchema.pick({
  _id: true,
  orderStatus: true,
  kitchenDate: true,
  deliveryDate: true,
});

// Subscription Zod Schema
export const SubscriptionSchema = z.object({
  userId: ObjectIdStringSchema,
  mealPlanId: ObjectIdStringSchema,
  saleTransactionId: ObjectIdStringSchema,
  mealPlanName: z
    .string()
    .min(1, { message: "Meal plan name is required" })
    .transform((v) => v.trim()),
  mealsPerday: z
    .number()
    .int({ message: "Meals per day must be an integer" })
    .positive({ message: "Meals per day must be greater than 0" }),
  calories: z.number().nonnegative({ message: "Calories cannot be negative" }),
  quantity: z
    .number()
    .int({ message: "Quantity must be an integer" })
    .positive({ message: "Quantity must be greater than 0" }),
  startDate: z
    .string()
    .refine((v) => !isNaN(Date.parse(v)), { message: "Invalid start date" }),
  endDate: z
    .string()
    .refine((v) => !isNaN(Date.parse(v)), { message: "Invalid end date" }),
  daysOccurences: z
    .number()
    .int({ message: "Days occurrences must be an integer" })
    .positive({ message: "Days occurrences must be greater than 0" }),
  deliveryWindow: z.string(),
  deliveryType: z.string(),
  subscriptionStatus: z
    .enum(["active", "cancelled", "completed"] as const)
    .default("active"),
  deliveryDates: z
    .array(
      z
        .string()
        .refine((v) => !isNaN(Date.parse(v)), { message: "Invalid date" }),
    )
    .min(1, { message: "At least one delivery date is required" }),
  kitchenDates: z
    .array(
      z
        .string()
        .refine((v) => !isNaN(Date.parse(v)), { message: "Invalid date" }),
    )
    .min(1, { message: "At least one kitchen date is required" }),
});

export const UpdateSubscriptionDtoSchema = SubscriptionSchema.partial();

export const SubscriptionReturnedSchema = SubscriptionSchema.extend({
  saleTransactionId: z.union([
    ObjectIdStringSchema,
    SaleTransactionPopulatedSubSchema,
  ]),
  _id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const PaginatedSubscriptionSchema = z.object({
  rows: z.array(SubscriptionReturnedSchema),
  totalCount: z.number(),
});

export const GetCustomerSubscriptionSchema = SubscriptionReturnedSchema.pick({
  _id: true,
  createdAt: true,
  startDate: true,
  endDate: true,
  mealPlanName: true,
  daysOccurences: true,
  subscriptionStatus: true,
  deliveryType: true,
  deliveryWindow: true,
  calories: true,
  saleTransactionId: true,
});

// Populated user in subscription
export const UserPopulatedSchema = z.object({
  _id: z.string(),
  email: z.string(),
  verified: z.boolean(),
  role: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const SubscriptionWithUserSchema = SubscriptionReturnedSchema.extend({
  userId: z.union([ObjectIdStringSchema, UserPopulatedSchema]),
});

export const SubscriptionsWithUserResponseSchema = z.object({
  subscriptions: z.array(SubscriptionWithUserSchema),
  pagination: z.object({
    total: z.number(),
    page: z.number(),
    limit: z.number(),
    totalPages: z.number(),
  }),
});
