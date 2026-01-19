import { apiClient } from "@/app/api/api.client";
import { toISODate } from "@/utils/date.utils";
import type {
  AssignRiderBody,
  CreateDeliveryTaskBody,
  CreateDeliveryTasksFromGroupingBody,
  CreateDeliveryTasksFromGroupingResponse,
  DeliveryBoardFilterValue,
  DeliveryTask,
  DeliveryTasksFilterValue,
  DeliveryTasksResponse,
  GroupedUnassignedOrdersResponse,
  RiderFilterTypes,
  RiderOptionsReturnedData,
  RiderProfileByIdResponse,
  RidersResponse,
  UnassignedOrdersListResponse,
  UpdateTaskStatusBody,
  CreateAssignedMultipleTaskBody,
  StorePickUpFilterValue,
  PickUpListResponse,
} from "../types/delivery-board.types";

export class DeliveryBoardService {
  private readonly basePath = "/delivery-board";

  // ============ Unassigned Orders ============

  /**
   * !Get grouped unassigned delivery orders ready for task creation
   */
  getGroupedUnassignedOrders = async ({
    deliveryDate,
    deliveryArea,
    deliveryWindow,
  }: Omit<DeliveryBoardFilterValue, "pageIndex" | "pageSize">) => {
    const params = new URLSearchParams();

    params.append("deliveryDate", toISODate(deliveryDate));
    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);

    return apiClient.get<GroupedUnassignedOrdersResponse>(
      `${this.basePath}/unassigned-orders?${params.toString()}`,
    );
  };

  /**
   * Get individual unassigned delivery orders (paginated)
   */
  getUnassignedOrdersList = async ({
    deliveryDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  }: DeliveryBoardFilterValue) => {
    const params = new URLSearchParams();
    params.append("deliveryDate", toISODate(deliveryDate));
    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);
    params.append("pageIndex", String(pageIndex));
    params.append("pageSize", String(pageSize));

    return apiClient.get<UnassignedOrdersListResponse>(
      `${this.basePath}/unassigned-orders/list?${params.toString()}`,
    );
  };

  // ============ Delivery Tasks ============

  /**
   * Get delivery tasks with filters
   */
  getDeliveryTasks = async ({
    deliveryDate,
    deliveryArea,
    deliveryWindow,
    taskStatus,
    assignedRiderId,
    pageIndex,
    pageSize,
  }: DeliveryTasksFilterValue) => {
    const params = new URLSearchParams();
    params.append("deliveryDate", toISODate(deliveryDate));
    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);
    if (taskStatus) params.append("taskStatus", taskStatus);
    if (assignedRiderId) params.append("assignedRiderId", assignedRiderId);
    params.append("pageIndex", String(pageIndex));
    params.append("pageSize", String(pageSize));

    return apiClient.get<DeliveryTasksResponse>(
      `${this.basePath}/tasks?${params.toString()}`,
    );
  };

  /**
   * Get single delivery task by ID
   */
  getDeliveryTaskById = async (taskId: string) => {
    return apiClient.get<DeliveryTask>(`${this.basePath}/tasks/${taskId}`);
  };

  createDeliveryTask = async (body: CreateDeliveryTaskBody) => {
    return apiClient.post<DeliveryTask>(`${this.basePath}/tasks`, body);
  };

  createDeliveryTasksFromGrouping = async (
    body: CreateDeliveryTasksFromGroupingBody,
  ) => {
    return apiClient.post<CreateDeliveryTasksFromGroupingResponse>(
      `${this.basePath}/tasks/auto-create`,
      {
        ...body,
        deliveryDate: toISODate(body.deliveryDate),
      },
    );
  };

  // ============ Rider Assignment ============
  assignRider = async (
    taskId: string,
    body: AssignRiderBody,
    skipValidation = false,
  ) => {
    const params = skipValidation ? "?skipValidation=true" : "";
    return apiClient.patch<DeliveryTask>(
      `${this.basePath}/tasks/${taskId}/assign${params}`,
      body,
    );
  };

  createAndAssignTasks = async (body: CreateAssignedMultipleTaskBody) => {
    return apiClient.post<CreateDeliveryTasksFromGroupingResponse>(
      `${this.basePath}/tasks/create-assign`,
      {
        ...body,
        deliveryDate: toISODate(body.deliveryDate),
      },
    );
  };

  unassignRider = async (taskId: string) => {
    return apiClient.patch<DeliveryTask>(
      `${this.basePath}/tasks/${taskId}/unassign`,
      {},
    );
  };

  // ============ Status Updates ============

  /**
   * Update delivery task status
   */
  updateTaskStatus = async (taskId: string, body: UpdateTaskStatusBody) => {
    return apiClient.patch<DeliveryTask>(
      `${this.basePath}/tasks/${taskId}/status`,
      body,
    );
  };

  /**
   * Mark a pickup order as picked up
   */
  markOrderPickedUp = async (orderId: string) => {
    return apiClient.patch<unknown>(
      `${this.basePath}/orders/${orderId}/pickup`,
      {},
    );
  };

  markMultipleOrdersAsPickedUp = async (orderIds: string[]) => {
    return apiClient.patch<unknown>(`${this.basePath}/orders/multiple-pickup`, {
      orderIds,
    });
  };

  getUnassignedPickUpOrdersTable = async ({
    deliveryDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  }: StorePickUpFilterValue) => {
    const params = new URLSearchParams();

    params.append("deliveryDate", toISODate(deliveryDate));

    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);

    params.append("pageIndex", String(pageIndex));
    params.append("pageSize", String(pageSize));

    return apiClient.get<PickUpListResponse>(
      `${this.basePath}/pickup/list?${params.toString()}`,
    );
  };

  // ============ Riders ============
  getAvailableRiders = async ({
    deliveryArea,
    deliveryWindow,
    isActive,
  }: RiderFilterTypes) => {
    const searchParams = new URLSearchParams();
    if (deliveryArea) searchParams.append("deliveryArea", deliveryArea);
    if (deliveryWindow) searchParams.append("deliveryWindow", deliveryWindow);
    if (isActive !== undefined)
      searchParams.append("isActive", String(isActive));

    const queryString = searchParams.toString();
    return apiClient.get<RidersResponse>(
      `${this.basePath}/riders${queryString ? `?${queryString}` : ""}`,
    );
  };

  getAvailableRidersOptions = async ({
    deliveryArea,
    deliveryWindow,
    isActive,
  }: RiderFilterTypes) => {
    const searchParams = new URLSearchParams();

    if (deliveryArea) searchParams.append("deliveryArea", deliveryArea);
    if (deliveryWindow) searchParams.append("deliveryWindow", deliveryWindow);
    if (isActive !== undefined)
      searchParams.append("isActive", String(isActive));

    const queryString = searchParams.toString();
    return apiClient.get<RiderOptionsReturnedData[]>(
      `${this.basePath}/riders/options${queryString ? `?${queryString}` : ""}`,
    );
  };

  getRiderProfileById = async (
    id: string,
  ): Promise<RiderProfileByIdResponse> => {
    return apiClient.get<RiderProfileByIdResponse>(
      `${this.basePath}/rider/${id}`,
    );
  };
}

export const deliveryBoardService = new DeliveryBoardService();
