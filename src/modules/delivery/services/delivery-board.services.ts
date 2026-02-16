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
  GenerateLabelsParams,
  GenerateLabelsResponse,
  DeliveryByTokenResponse,
  UpdateStatusViaQrBody,
  RouteOptimizerFilterValue,
  RouteOptimizerTasksResponse,
  UpdateTaskSequencesBody,
  UpdateTaskSequencesResponse,
  AssignRiderWithSequencesBody,
  OnlineRidersResponse,
  OnlineRidersFilterValue,
} from "../types/delivery-board.types";

export class DeliveryBoardService {
  private readonly basePath = "/api/delivery-board";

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
  updateTaskStatus = async (taskId: string, body: UpdateTaskStatusBody) => {
    return apiClient.patch<DeliveryTask>(
      `${this.basePath}/tasks/${taskId}/status`,
      body,
    );
  };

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

  getRiderProfileByUserId = async (
    userId: string,
  ): Promise<RiderProfileByIdResponse> => {
    return apiClient.get<RiderProfileByIdResponse>(
      `${this.basePath}/riders/${userId}`,
    );
  };

  // ============ Delivery Labels ============
  generateLabels = async ({
    deliveryDate,
    deliveryArea,
    deliveryWindow,
  }: GenerateLabelsParams) => {
    const params = new URLSearchParams();
    params.append("deliveryDate", toISODate(deliveryDate));
    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);

    return apiClient.post<GenerateLabelsResponse>(
      `/api/delivery-labels/generate?${params.toString()}`,
      {},
    );
  };

  downloadLabelsPdf = async ({
    deliveryDate,
    deliveryArea,
    deliveryWindow,
  }: GenerateLabelsParams) => {
    const params = new URLSearchParams();
    params.append("deliveryDate", toISODate(deliveryDate));
    if (deliveryArea) params.append("deliveryArea", deliveryArea);
    if (deliveryWindow) params.append("deliveryWindow", deliveryWindow);

    const response = await fetch(
      `${apiClient.defaults.baseURL}/api/delivery-labels/download?${params.toString()}`,
      {
        method: "GET",
        headers: apiClient.defaults.headers.common as Record<string, string>,
      },
    );

    if (!response.ok) {
      throw new Error("Failed to download labels");
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `delivery-labels-${toISODate(deliveryDate)}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  getDeliveryByToken = async (token: string) => {
    return apiClient.get<DeliveryByTokenResponse>(
      `/api/delivery-labels/scan/${token}`,
    );
  };

  updateStatusViaQr = async (token: string, body: UpdateStatusViaQrBody) => {
    return apiClient.patch<DeliveryTask>(
      `/api/delivery-labels/scan/${token}/status`,
      body,
    );
  };

  // ============ Route Optimizer ============

  /**
   * Get tasks for route optimizer with coordinates
   */
  getTasksForRouteOptimizer = async ({
    deliveryDate,
    deliveryArea,
    deliveryWindow,
    assignedRiderId,
  }: RouteOptimizerFilterValue) => {
    const params = new URLSearchParams();
    params.append("deliveryDate", toISODate(deliveryDate));
    params.append("deliveryArea", deliveryArea);
    params.append("deliveryWindow", deliveryWindow);
    if (assignedRiderId) params.append("assignedRiderId", assignedRiderId);

    return apiClient.get<RouteOptimizerTasksResponse>(
      `${this.basePath}/route-optimizer/tasks?${params.toString()}`,
    );
  };

  /**
   * Update task sequences (after drag-and-drop reordering)
   */
  updateTaskSequences = async (body: UpdateTaskSequencesBody) => {
    return apiClient.patch<UpdateTaskSequencesResponse>(
      `${this.basePath}/route-optimizer/sequences`,
      body,
    );
  };

  /**
   * Create delivery tasks without assigning rider
   */
  createTasksWithoutRider = async (
    body: CreateDeliveryTasksFromGroupingBody,
  ) => {
    return apiClient.post<CreateDeliveryTasksFromGroupingResponse>(
      `${this.basePath}/route-optimizer/create-tasks`,
      {
        ...body,
        deliveryDate: toISODate(body.deliveryDate),
      },
    );
  };

  /**
   * Assign rider to tasks with optional sequence updates
   */
  assignRiderWithSequences = async (body: AssignRiderWithSequencesBody) => {
    return apiClient.post<UpdateTaskSequencesResponse>(
      `${this.basePath}/route-optimizer/assign-with-sequences`,
      body,
    );
  };

  // ============ GPS Tracking / Online Riders ============

  /**
   * Get all online riders with their current locations
   */
  getOnlineRiders = async (filters?: OnlineRidersFilterValue) => {
    const params = new URLSearchParams();
    if (filters?.deliveryArea) {
      params.append("deliveryArea", filters.deliveryArea);
    }

    const queryString = params.toString();
    const url = queryString
      ? `${this.basePath}/riders/online?${queryString}`
      : `${this.basePath}/riders/online`;

    return apiClient.get<OnlineRidersResponse>(url);
  };
}

export const deliveryBoardService = new DeliveryBoardService();
