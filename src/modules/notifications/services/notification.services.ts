import { apiClient } from "@/app/api/api.client";
import type {
  NotificationFiltersTableValue,
  UnreadCountData,
  MarkAsReadRequest,
  PaginatedNotificationResponse,
} from "@/modules/notifications/notification.schema";

export class NotificationService {
  private readonly basepath = "/api/notifications";

  getNotificationsService = async ({
    pageIndex,
    pageSize,
    priority,
    category,
    status,
  }: NotificationFiltersTableValue): Promise<PaginatedNotificationResponse> => {
    const params = new URLSearchParams();

    if (pageIndex !== undefined) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));
    if (priority) params.append("priority", String(priority));
    if (category) params.append("category", String(category));
    if (status) params.append("status", String(status));

    return apiClient.get<PaginatedNotificationResponse>(
      `${this.basepath}?${params.toString()}`,
    );
  };

  getUnreadCountService = async (): Promise<UnreadCountData> => {
    return apiClient.get<UnreadCountData>(`${this.basepath}/unread-count`);
  };

  markAsReadService = async (notificationId: string): Promise<void> => {
    return apiClient.patch<void>(`${this.basepath}/${notificationId}/read`);
  };

  markManyAsReadService = async (request: MarkAsReadRequest): Promise<void> => {
    return apiClient.patch<void>(`${this.basepath}/mark-read`, request);
  };

  markAllAsReadService = async (): Promise<void> => {
    return apiClient.patch<void>(`${this.basepath}/mark-all-read`);
  };

  dismissService = async (notificationId: string): Promise<void> => {
    return apiClient.patch<void>(`${this.basepath}/${notificationId}/dismiss`);
  };
}

export const notificationService = new NotificationService();
