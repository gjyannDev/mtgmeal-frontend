import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { notificationService } from "@/modules/notifications/services/notification.services";
import { notificationKeys } from "@/modules/notifications/queries/notification.keys";
import type {
  PaginatedNotificationResponse,
  NotificationFiltersTableValue,
  NotificationTableData,
} from "@/modules/notifications/notification.schema";

export const useGetNotificationPageData = (
  filters: NotificationFiltersTableValue
) => {
  return useQuery<
    PaginatedNotificationResponse,
    Error,
    { rows: NotificationTableData[]; totalCount: number }
  >({
    queryKey: notificationKeys.notifications.tableList(filters),
    queryFn: async () =>
      await notificationService.getNotificationsService({
        pageIndex: filters.pageIndex,
        pageSize: filters.pageSize,
        priority: filters.priority,
        category: filters.category,
        status: filters.status,
      }),
    select: (data) => ({
      rows: data.rows,
      totalCount: data.totalCount,
    }),
    staleTime: 1000 * 60 * 3,
  });
};

export function useUnreadCount() {
  return useQuery({
    queryKey: notificationKeys.notifications.unreadCount(),
    queryFn: () => notificationService.getUnreadCountService(),
    refetchInterval: 30000,
    staleTime: 1000 * 60 * 3,
  });
}

export function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationService.markAsReadService,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: notificationKeys.notifications.all(),
      });
    },
  });
}

export function useMarkAllAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationService.markAllAsReadService,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: notificationKeys.notifications.all(),
      });
      toast.success("All notifications marked as read");
    },
  });
}

export function useDismissNotification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationService.dismissService,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: notificationKeys.notifications.all(),
      });
    },
  });
}
