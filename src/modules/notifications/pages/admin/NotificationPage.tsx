import NotificationItem from "@/modules/notifications/components/NotificationItem";
import type { NotificationValueTypes } from "@/modules/notifications/notification.schema";
import {
  useGetNotificationPageData,
  useMarkAsRead,
} from "@/modules/notifications/queries/notification.queries";
import { useState } from "react";

export default function NotificationPage() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data: notifications } = useGetNotificationPageData({
    pageIndex,
    pageSize,
  });

  const { mutate: markAsRead } = useMarkAsRead();

  const handleNotificationClick = (notification: NotificationValueTypes) => {
    if (notification.status === "unread") {
      markAsRead(notification._id);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-12">
        {notifications?.rows.map((notification) => (
          <NotificationItem
            key={notification._id}
            notification={notification}
            onClick={() => handleNotificationClick(notification)}
          />
        ))}
      </div>
    </div>
  );
}
