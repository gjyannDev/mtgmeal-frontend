import z from "zod";

// ============ Enums for Zod Schemas ============
export const DeliveryTaskStatusEnum = {
  Pending: "pending",
  Assigned: "assigned",
  OutForDelivery: "out_for_delivery",
  Completed: "completed",
  Cancelled: "cancelled",
} as const;

export const CoordinatesAccuracyEnum = {
  Rooftop: "rooftop",
  Street: "street",
  City: "city",
  None: "none",
} as const;

// ============ Core Schemas ============

// Coordinates Schema
export const CoordinatesSchema = z.object({
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  accuracy: z.nativeEnum(CoordinatesAccuracyEnum).optional(),
});

// Grouped Order Schema
export const GroupedOrderKeySchema = z.object({
  userId: z.string(),
  addressId: z.string().nullable(),
  deliveryWindow: z.string(),
  deliveryDate: z.string(),
  deliveryArea: z.string(),
});

export const GroupedOrderDataSchema = z.object({
  key: GroupedOrderKeySchema,
  orderIds: z.array(z.string()),
  orderCount: z.number(),
  totalAmount: z.number(),
  customerName: z.string().nullable(),
  addressLine1: z.string().nullable(),
  city: z.string().nullable(),
});

// Delivery Task Schema
export const DeliveryTaskSchema = z.object({
  _id: z.string(),
  orderIds: z.array(z.string()),
  addressId: z.string().nullable(),
  userId: z.string(),
  deliveryArea: z.string(),
  deliveryWindow: z.string(),
  deliveryDate: z.string(),
  assignedRiderId: z.string().nullable(),
  taskStatus: z.nativeEnum(DeliveryTaskStatusEnum),
  notes: z.string(),
  completedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  coordinates: CoordinatesSchema.optional(),
  routeSequence: z.number().nullable().optional(),
  mealPlanName: z.string().nullable().optional(),
  mealsPerDay: z.number().nullable().optional(),
  calories: z.number().nullable().optional(),
  orderCount: z.number().optional(),
  totalAmount: z.number().optional(),
  customerName: z.string().nullable().optional(),
  addressLine: z.string().nullable().optional(),
  riderName: z.string().nullable().optional(),
  riderPhone: z.string().nullable().optional(),
});

// Populated Address and Rider schemas
export const AddressPopulatedSchema = z.object({
  _id: z.string(),
  fullName: z.string(),
  line1: z.string(),
  city: z.string(),
});

export const AssignedRiderPopulatedSchema = z.object({
  _id: z.string(),
  phoneNumber: z.string().nullable(),
  riderName: z.string(),
});

const AddressOrIdSchema = z
  .union([z.string(), AddressPopulatedSchema])
  .nullable();

const RiderOrIdSchema = z
  .union([z.string(), AssignedRiderPopulatedSchema])
  .nullable();

export const DeliveryTaskPopulatedSchema = DeliveryTaskSchema.extend({
  addressId: AddressOrIdSchema,
  assignedRiderId: RiderOrIdSchema,
});

// Rider Profile Schema
export const RiderProfileSchema = z.object({
  userId: z.union([
    z.string(),
    z.object({
      _id: z.string(),
      email: z.string(),
    }),
  ]),
  riderName: z.string(),
  deliveryAreas: z.array(z.string()),
  availableWindows: z.array(z.string()),
  vehicleType: z.string(),
  vehiclePlateNumber: z.string(),
  isActive: z.boolean(),
  phoneNumber: z.string(),
  // GPS Tracking Fields (optional — populated from the rider profile model)
  isOnline: z.boolean().optional(),
  lastLocationUpdate: z.string().nullable().optional(),
  trackingStartedAt: z.string().nullable().optional(),
});

export const RiderProfileReturnedSchema = RiderProfileSchema.extend({
  _id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const RiderProfileByIdSchema = RiderProfileReturnedSchema.omit({
  createdAt: true,
  updatedAt: true,
});

// Unassigned Order Schema
export const UnassignedOrderSchema = z.object({
  saleTransactionId: z.union([
    z.string(),
    z.object({
      _id: z.string(),
      customerName: z.string(),
    }),
  ]),
  mealPlanName: z.string(),
  deliveryDate: z.string(),
  deliveryWindow: z.string(),
  deliveryType: z.string(),
  deliveryArea: z.string(),
  orderStatus: z.string(),
  amount: z.number(),
});

export const UnassignedOrderReturnedSchema = UnassignedOrderSchema.extend({
  _id: z.string(),
  createdAt: z.string(),
});

// ============ Response Schemas ============
export const GroupedUnassignedOrdersResponseSchema = z.object({
  groupedOrders: z.array(GroupedOrderDataSchema),
});

export const UnassignedOrdersListResponseSchema = z.object({
  rows: z.array(UnassignedOrderReturnedSchema),
  totalCount: z.number(),
});

export const PickUpOrdersListResponseSchema =
  UnassignedOrdersListResponseSchema;

export const DeliveryTasksResponseSchema = z.object({
  rows: z.array(DeliveryTaskSchema),
  totalCount: z.number(),
});

export const RidersResponseSchema = z.object({
  riders: z.array(RiderProfileReturnedSchema),
});

export const RiderOptionsReturnedSchema = RiderProfileSchema.pick({
  userId: true,
  riderName: true,
});

export const CreateDeliveryTasksFromGroupingResponseSchema = z.object({
  createdTasks: z.number(),
  tasks: z.array(DeliveryTaskSchema),
});

// ============ Filter Schemas ============
export const AssignedRiderFilterSchema = z.object({
  deliveryWindow: z.string().min(1, "Delivery window is required"),
  deliveryArea: z.string().min(1, "Delivery area is required"),
});

export const PickUpFilterSchema = z.object({
  deliveryWindow: z.string().min(1, "Delivery window is required"),
  deliveryArea: z.string().min(1, "Delivery area is required"),
});

export const RouteOptimizerFilterSchema = z.object({
  deliveryDate: z.string().min(1, "Delivery date is required"),
  deliveryArea: z.string().min(1, "Delivery area is required"),
  deliveryWindow: z.string().min(1, "Delivery window is required"),
});

export const RiderTrackingFilterSchema = z.object({
  deliveryArea: z.string().optional(),
});

// ============ GPS Tracking / Online Riders Schemas ============

// Rider Location Schema
export const RiderLocationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  timestamp: z.string(),
  accuracy: z.number().nullable().optional(),
  speed: z.number().nullable().optional(),
  heading: z.number().nullable().optional(),
});

// Online Rider Schema
export const OnlineRiderSchema = z.object({
  _id: z.string(),
  userId: z
    .union([
      z.string(),
      z.object({
        _id: z.string(),
        firstName: z.string().optional(),
        lastName: z.string().optional(),
        email: z.string().optional(),
      }),
    ])
    .nullable(),
  riderName: z.string().nullable(),
  deliveryAreas: z.array(z.string()),
  currentLocation: RiderLocationSchema.nullable(),
  lastLocationUpdate: z.string().nullable(),
  trackingStartedAt: z.string().nullable(),
});

// ============ Type Exports ============
export type RiderTrackingFilterValues = z.infer<
  typeof RiderTrackingFilterSchema
>;
export type RouteOptimizerFilterFormValues = z.infer<
  typeof RouteOptimizerFilterSchema
>;
