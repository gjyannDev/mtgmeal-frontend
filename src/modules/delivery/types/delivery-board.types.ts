import type { SelectOption } from "@/modules/inventory/types/inventory.types";
import { z } from "zod";
import {
  CoordinatesSchema,
  GroupedOrderKeySchema,
  GroupedOrderDataSchema,
  DeliveryTaskSchema,
  RiderProfileSchema,
  RiderProfileReturnedSchema,
  RiderProfileByIdSchema,
  UnassignedOrderSchema,
  GroupedUnassignedOrdersResponseSchema,
  UnassignedOrderReturnedSchema,
  UnassignedOrdersListResponseSchema,
  PickUpOrdersListResponseSchema,
  DeliveryTasksResponseSchema,
  RidersResponseSchema,
  RiderOptionsReturnedSchema,
  CreateDeliveryTasksFromGroupingResponseSchema,
  RiderLocationSchema,
  OnlineRiderSchema,
  RouteOptimizerFilterSchema,
  DeliveryTaskStatusEnum,
  CoordinatesAccuracyEnum,
} from "@/modules/delivery/delivery.schema";

// ============ Enums ============
export { DeliveryTaskStatusEnum, CoordinatesAccuracyEnum };

export type DeliveryTaskStatus =
  (typeof DeliveryTaskStatusEnum)[keyof typeof DeliveryTaskStatusEnum];

export type CoordinatesAccuracy =
  (typeof CoordinatesAccuracyEnum)[keyof typeof CoordinatesAccuracyEnum];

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

// ============ TypeScript Types (inferred from schemas) ============
export type Coordinates = z.infer<typeof CoordinatesSchema>;
export type GroupedOrderKey = z.infer<typeof GroupedOrderKeySchema>;
export type GroupedOrderData = z.infer<typeof GroupedOrderDataSchema>;
export type DeliveryTask = z.infer<typeof DeliveryTaskSchema>;
export type RiderProfile = z.infer<typeof RiderProfileSchema>;
export type RiderProfileReturnedData = z.infer<
  typeof RiderProfileReturnedSchema
>;
export type RiderProfileByIdResponse = z.infer<typeof RiderProfileByIdSchema>;
export type UnassignedOrder = z.infer<typeof UnassignedOrderSchema>;
export type RiderLocation = z.infer<typeof RiderLocationSchema>;
export type OnlineRider = z.infer<typeof OnlineRiderSchema>;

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

export type RouteOptimizerFilterValue = {
  deliveryDate: string;
  deliveryArea: string;
  deliveryWindow: string;
  assignedRiderId?: string;
};

export type RouteOptimizerFilterFormValues = z.infer<
  typeof RouteOptimizerFilterSchema
>;

// ============ Request Body Types ============
export type CreateDeliveryTaskBody = {
  orderIds: string[];
};

export type CreateDeliveryTasksFromGroupingBody = {
  deliveryDate: string;
  deliveryArea?: string;
  deliveryWindow?: string;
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

// ============ GPS Tracking / Online Riders Types ============
export type OnlineRidersResponse = OnlineRider[];
export type OnlineRidersFilterValue = {
  deliveryArea?: string;
};

// ============ Component Props Types ============
export type DeliveryMapProps = {
  tasks: DeliveryTask[];
  selectedTaskId?: string | null;
  onTaskClick?: (task: DeliveryTask) => void;
  showRoute?: boolean;
  className?: string;
};

export type RiderTrackingMapProps = {
  riders: OnlineRider[];
  selectedRiderId?: string | null;
  onRiderClick?: (rider: OnlineRider) => void;
  className?: string;
};
