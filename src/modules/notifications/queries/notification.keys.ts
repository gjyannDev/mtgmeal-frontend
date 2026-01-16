export const notificationKeys = {
  all: ["notification"] as const,

  notifications: {
    all: () => [...notificationKeys.all, "notifications"] as const,

    lists: () => [...notificationKeys.notifications.all(), "list"] as const,

    tableList: (filters?: { pageIndex?: number; pageSize?: number }) =>
      [...notificationKeys.notifications.list(), filters] as const,

    list: (filters?: unknown) =>
      [...notificationKeys.notifications.lists(), filters] as const,

    details: () => [...notificationKeys.notifications.all(), "detail"] as const,

    detail: (id: string) =>
      [...notificationKeys.notifications.details(), id] as const,

    unreadCount: () => [...notificationKeys.all, "unread-count"] as const,
  },
};
