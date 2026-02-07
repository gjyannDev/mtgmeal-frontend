import type { SelectOption } from "@/modules/inventory/types/inventory.types";
import { z } from "zod";

// ============ Enums ============
export const DeliveryTaskStatusEnum = {
  Pending: "pending",
  Assigned: "assigned",
  OutForDelivery: "out_for_delivery",
  Completed: "completed",
  Cancelled: "cancelled",
} as const;

export type DeliveryTaskStatus =
  (typeof DeliveryTaskStatusEnum)[keyof typeof DeliveryTaskStatusEnum];

export const DeliveryTypeEnum = {
  Delivery: "delivery",
  Pickup: "pickup",
} as const;

export type DeliveryType =
  (typeof DeliveryTypeEnum)[keyof typeof DeliveryTypeEnum];

export const OrderStatusEnum = {
  Scheduled: "scheduled",
  InKitchen: "in_kitchen",
  Prepared: "prepared",
  Assigned: "assigned",
  OutForDelivery: "out_for_delivery",
  Delivered: "delivered",
  PickedUp: "picked_up",
  Cancelled: "cancelled",
} as const;

export type OrderStatus =
  (typeof OrderStatusEnum)[keyof typeof OrderStatusEnum];

// ============ Zod Schemas ============

// Coordinates Accuracy Enum
export const CoordinatesAccuracyEnum = {
  Rooftop: "rooftop", // Exact address location
  Street: "street", // Street-level accuracy
  City: "city", // City center only (not accurate)
  None: "none", // Failed to geocode
} as const;

export type CoordinatesAccuracy =
  (typeof CoordinatesAccuracyEnum)[keyof typeof CoordinatesAccuracyEnum];

// Coordinates Schema
export const CoordinatesSchema = z.object({
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  accuracy: z.nativeEnum(CoordinatesAccuracyEnum).optional(),
});

export type Coordinates = z.infer<typeof CoordinatesSchema>;

// Grouped Order Schema (for creating delivery tasks)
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
  // Coordinates for map display
  coordinates: CoordinatesSchema.optional(),
  // Route sequence for ordering deliveries
  routeSequence: z.number().nullable().optional(),
  // Meal plan details
  mealPlanName: z.string().nullable().optional(),
  mealsPerDay: z.number().nullable().optional(),
  calories: z.number().nullable().optional(),
  // Populated fields
  orderCount: z.number().optional(),
  totalAmount: z.number().optional(),
  customerName: z.string().nullable().optional(),
  addressLine: z.string().nullable().optional(),
  riderName: z.string().nullable().optional(),
  riderPhone: z.string().nullable().optional(),
});

// Populated Address and Rider schemas (for responses where _id fields are populated)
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

// ============ Response Schemas ============
export const GroupedUnassignedOrdersResponseSchema = z.object({
  groupedOrders: z.array(GroupedOrderDataSchema),
});

export const UnassignedOrderReturnedSchema = UnassignedOrderSchema.extend({
  _id: z.string(),
  createdAt: z.string(),
});

export const UnassignedOrdersListResponseSchema = z.object({
  rows: z.array(UnassignedOrderReturnedSchema),
  totalCount: z.number(),
});

// Pickup list uses the same shape as unassigned orders list; reuse schema
export const PickUpOrdersListResponseSchema =
  UnassignedOrdersListResponseSchema;

export const DeliveryTasksResponseSchema = z.object({
  rows: z.array(DeliveryTaskSchema),
  totalCount: z.number(),
});

export const RidersResponseSchema = z.object({
  riders: z.array(RiderProfileSchema),
});

export const RiderOptionsReturnedSchema = RiderProfileSchema.pick({
  userId: true,
  riderName: true,
});

export const CreateDeliveryTasksFromGroupingResponseSchema = z.object({
  createdTasks: z.number(),
  tasks: z.array(DeliveryTaskSchema),
});

// ============ TypeScript Types ============
export type GroupedOrderKey = z.infer<typeof GroupedOrderKeySchema>;
export type GroupedOrderData = z.infer<typeof GroupedOrderDataSchema>;
export type DeliveryTask = z.infer<typeof DeliveryTaskSchema>;
export type RiderProfile = z.infer<typeof RiderProfileSchema>;
export type RiderProfileReturnedData = z.infer<
  typeof RiderProfileReturnedSchema
>;
export type RiderProfileByIdResponse = z.infer<typeof RiderProfileByIdSchema>;
export type UnassignedOrder = z.infer<typeof UnassignedOrderSchema>;

export type GroupedUnassignedOrdersResponse = z.infer<
  typeof GroupedUnassignedOrdersResponseSchema
>;
export type UnassignedOrdersListResponse = z.infer<
  typeof UnassignedOrdersListResponseSchema
>;
export type DeliveryTasksResponse = z.infer<typeof DeliveryTasksResponseSchema>;
export type RidersResponse = z.infer<typeof RidersResponseSchema>;
export type CreateDeliveryTasksFromGroupingResponse = z.infer<
  typeof CreateDeliveryTasksFromGroupingResponseSchema
>;
export type UnassignedOrderTableData = z.infer<
  typeof UnassignedOrderReturnedSchema
>;
export type RiderOptionsReturnedData = z.infer<
  typeof RiderOptionsReturnedSchema
>;
export type DeliveryTaskTableData = z.infer<typeof DeliveryTaskSchema>;
export type PickUpListResponse = z.infer<typeof PickUpOrdersListResponseSchema>;
export type PickUpOrderTableData = z.infer<
  typeof UnassignedOrderReturnedSchema
>;

// ============ Filter Types ============
export type DeliveryBoardFilterValue = {
  deliveryDate: string;
  deliveryArea?: string;
  deliveryWindow?: string;
  pageIndex: number;
  pageSize: number;
};

export type DeliveryTasksFilterValue = DeliveryBoardFilterValue & {
  taskStatus?: DeliveryTaskStatus;
  assignedRiderId?: string;
};

export type RiderFilterTypes = {
  deliveryArea?: string;
  deliveryWindow?: string;
  isActive?: boolean;
};

export type StorePickUpFilterValue = {
  deliveryDate: string;
  deliveryArea?: string;
  deliveryWindow?: string;
  pageIndex: number;
  pageSize: number;
};

// ============ Request Body Types ============
export type CreateDeliveryTaskBody = {
  orderIds: string[];
};

export type CreateDeliveryTasksFromGroupingBody = {
  deliveryDate: string;
  deliveryArea: string;
  deliveryWindow: string;
};

export type AssignRiderBody = {
  riderId: string;
};

// Combined body used by POST /delivery-board/tasks/create-assign
export type CreateAssignedMultipleTaskBody =
  CreateDeliveryTasksFromGroupingBody & AssignRiderBody;

export type UpdateTaskStatusBody = {
  status: DeliveryTaskStatus;
};

export const AssignedRiderFilterSchema = z.object({
  deliveryWindow: z.string().min(1, "Delivery window is required"),
  deliveryArea: z.string().min(1, "Delivery area is required"),
});

export const PickUpFilterSchema = z.object({
  deliveryWindow: z.string().min(1, "Delivery window is required"),
  deliveryArea: z.string().min(1, "Delivery area is required"),
});

// ============ SSE Event Types ============
export type DeliveryTaskSSEEvent = {
  type: "delivery_task_update";
  operationType: "insert" | "update";
  data: {
    _id: string;
    taskStatus: DeliveryTaskStatus;
    assignedRiderId: string | null;
    deliveryArea: string;
    deliveryWindow: string;
    deliveryDate: string;
  };
};

// ================== RFC Types ===========
export type AssignRiderModalParams = CreateDeliveryTasksFromGroupingBody & {
  riders: SelectOption[];
  onClose: () => void;
};

export type AssignModalFormValues = {
  riderId?: string;
};

// ================== Delivery Label Types ===========
export type GenerateLabelsParams = {
  deliveryDate: string;
  deliveryArea?: string;
  deliveryWindow?: string;
};

export type DeliveryLabelData = {
  taskId: string;
  customerName: string;
  mealPlanName: string | null;
  deliveryAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
  };
  deliveryWindow: string;
  deliveryDate: string;
  deliveryArea: string;
  orderCount: number;
  specialInstructions?: string;
  qrCodeDataUrl: string;
  routeSequence: number | null;
};

export type GenerateLabelsResponse = {
  labels: DeliveryLabelData[];
  count: number;
};

export type DeliveryByTokenResponse = {
  taskId: string;
  customerName: string;
  deliveryAddress: string;
  orderCount: number;
  taskStatus: DeliveryTaskStatus;
  deliveryWindow: string;
  deliveryDate: string;
};

export type UpdateStatusViaQrBody = {
  status: DeliveryTaskStatus;
};

// ============ Route Optimizer Types ============
export type RouteOptimizerFilterValue = {
  deliveryDate: string;
  deliveryArea: string;
  deliveryWindow: string;
  assignedRiderId?: string;
};

export type RouteOptimizerTasksResponse = {
  tasksWithCoordinates: DeliveryTask[];
  tasksWithoutCoordinates: DeliveryTask[];
  totalCount: number;
};

export type TaskSequenceUpdate = {
  taskId: string;
  routeSequence: number;
};

export type UpdateTaskSequencesBody = {
  sequences: TaskSequenceUpdate[];
};

export type UpdateTaskSequencesResponse = {
  tasks: DeliveryTask[];
};

export type AssignRiderWithSequencesBody = {
  taskIds: string[];
  riderId: string;
  sequences?: TaskSequenceUpdate[];
};

export const RouteOptimizerFilterSchema = z.object({
  deliveryDate: z.string().min(1, "Delivery date is required"),
  deliveryArea: z.string().min(1, "Delivery area is required"),
  deliveryWindow: z.string().min(1, "Delivery window is required"),
});

export type RouteOptimizerFilterFormValues = z.infer<
  typeof RouteOptimizerFilterSchema
>;

// ============ GPS Tracking / Online Riders Types ============

// Rider Location Schema
export const RiderLocationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  timestamp: z.string(),
  accuracy: z.number().nullable().optional(),
  speed: z.number().nullable().optional(),
  heading: z.number().nullable().optional(),
});

export type RiderLocation = z.infer<typeof RiderLocationSchema>;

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

export type OnlineRider = z.infer<typeof OnlineRiderSchema>;
export type OnlineRidersResponse = OnlineRider[];
export type OnlineRidersFilterValue = {
  deliveryArea?: string;
};

// SSE Rider Location Update Event
export type RiderLocationUpdateEvent = {
  type: "rider_location_update";
  data: {
    _id: string;
    riderId: string;
    userId: string | null;
    riderName: string | null;
    isOnline: boolean;
    currentLocation: RiderLocation | null;
    lastLocationUpdate: string | null;
    trackingStartedAt: string | null;
    deliveryAreas: string[];
  };
};

//Component props types
export type DeliveryMapProps = {
  tasks: DeliveryTask[];
  selectedTaskId?: string | null;
  onTaskClick?: (task: DeliveryTask) => void;
  showRoute?: boolean;
  className?: string;
};
