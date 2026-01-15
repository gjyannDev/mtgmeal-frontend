import NotificationItem from "@/modules/notifications/components/NotificationItem";
import {
  NotificationFiltlerFormSchema,
  type NotificationValueTypes,
} from "@/modules/notifications/notification.schema";
import {
  useGetNotificationPageData,
  useMarkAsRead,
} from "@/modules/notifications/queries/notification.queries";
import type { NotificationFiltlerFormValues } from "@/modules/notifications/types/notification.types";
import { SelectField } from "@/my-components/form/SelectField";
import {
  notificationCategoryOptions,
  notificationPriorityOptions,
  notificationStatusOptions,
} from "@/utils/select-options.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function NotificationPage() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const form = useForm<NotificationFiltlerFormValues>({
    resolver: zodResolver(NotificationFiltlerFormSchema),
    defaultValues: {
      status: "",
      category: "",
      priority: "",
    },
  });

  const {
    control,
    watch,
    formState: { errors },
  } = form;

  const status = watch("status");
  const category = watch("category");
  const priority = watch("priority");

  const { data: notifications } = useGetNotificationPageData({
    status,
    category,
    priority,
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
    <div className="flex flex-col gap-24">
      <div className="flex items-start justify-between">
        <div className="flex gap-16">
          <SelectField
            name="status"
            control={control}
            placeholder="status"
            options={notificationStatusOptions}
            error={errors.status?.message}
            width="w-[140px]"
            isClearable
          />
          <SelectField
            name="category"
            control={control}
            placeholder="category"
            options={notificationCategoryOptions}
            error={errors.category?.message}
            width="w-[140px]"
            isClearable
          />
          <SelectField
            name="priority"
            control={control}
            placeholder="priority"
            options={notificationPriorityOptions}
            error={errors.priority?.message}
            width="w-[140px]"
            isClearable
          />
        </div>
        <div></div>
      </div>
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
