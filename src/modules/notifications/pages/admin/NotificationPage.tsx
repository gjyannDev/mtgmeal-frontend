import NotificationItem from "@/modules/notifications/components/NotificationItem";
import type { NotificationValueTypes } from "@/modules/notifications/notification.schema";
import { useGetNotificationPageData } from "@/modules/notifications/queries/notification.queries";
import { useState } from "react";

export default function NotificationPage() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data: notifications } = useGetNotificationPageData({
    pageIndex,
    pageSize,
  });

  console.log(notifications);

  const handleDismiss = (e: React.MouseEvent, notificationId: string) => {};

  const handleNotificationClick = (notification: NotificationValueTypes) => {
    console.log(notification);
  };

  return (
    <div>
      {notifications?.rows.map((notification) => (
        <NotificationItem
          key={notification._id}
          notification={notification}
          onClick={() => handleNotificationClick(notification)}
          onDismiss={(e) => handleDismiss(e, notification._id)}
        />
      ))}
    </div>
  );
}
