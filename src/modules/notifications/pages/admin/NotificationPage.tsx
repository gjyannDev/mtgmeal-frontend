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
  generatePageSizeOptions,
} from "@/utils/select-options.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyPage } from "@/my-components/empty/EmptyPage";
import NoDataImage from "@/assets/images/no_data.svg";
import { useQueryClient } from "@tanstack/react-query";
import { notificationKeys } from "@/modules/notifications/queries/notification.keys";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";

export default function NotificationPage() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const queryClient = useQueryClient();
  const pageSizeOptions = generatePageSizeOptions(5, 50, 5);
  const { user } = useAuthUserStore();
  const isKitchen = user?.role === "kitchen";

  const form = useForm<NotificationFiltlerFormValues>({
    resolver: zodResolver(NotificationFiltlerFormSchema),
    defaultValues: {
      status: "",
      category: isKitchen ? "stock" : "",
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

  const {
    data: notifications,
    isLoading: isNotificationsLoading,
    isError: isNotificationsError,
  } = useGetNotificationPageData({
    status,
    category,
    priority,
    pageIndex,
    pageSize,
  });
  const { mutate: markAsRead } = useMarkAsRead();

  const handleNotificationClick = (notification: NotificationValueTypes) => {
    if (notification.status === "unread") {
      markAsRead(notification._id, {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: notificationKeys.notifications.unreadCount(),
          });
        },
      });
    }
  };

  const totalPages = Math.ceil((notifications?.totalCount || 0) / pageSize);
  const canGoBack = pageIndex > 0;
  const canGoNext = pageIndex < totalPages - 1;

  const handlePreviousPage = () => {
    if (canGoBack) {
      setPageIndex((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (canGoNext) {
      setPageIndex((prev) => prev + 1);
    }
  };

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setPageIndex(0);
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
          {!isKitchen && (
            <SelectField
              name="category"
              control={control}
              placeholder="category"
              options={notificationCategoryOptions}
              error={errors.category?.message}
              width="w-[140px]"
              isClearable
            />
          )}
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
        {isNotificationsLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="py-3 px-4 border-b border-gray-200 flex gap-3"
            >
              {/* Icon placeholder */}
              <Skeleton className="h-5 w-5 mt-0.5 shrink-0 rounded-full" />
              <div className="flex-1 flex flex-col gap-2">
                {/* Title row */}
                <div className="flex items-center justify-between gap-2">
                  <Skeleton className="h-4 w-2/5 rounded-md" />
                  <Skeleton className="h-3 w-16 rounded-md" />
                </div>
                {/* Message */}
                <Skeleton
                  className={`h-3 rounded-md ${
                    i % 2 === 0 ? "w-3/4" : "w-5/6"
                  }`}
                />
                <Skeleton className="h-3 w-1/2 rounded-md" />
                {/* Footer row */}
                <div className="flex items-center gap-2">
                  <Skeleton className="h-3 w-16 rounded-md" />
                  <Skeleton className="h-5 w-14 rounded-full" />
                </div>
              </div>
            </div>
          ))
        ) : isNotificationsError ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load notifications. Please check your connection and try
              again.
            </AlertDescription>
          </Alert>
        ) : notifications?.rows && notifications.rows.length > 0 ? (
          notifications.rows.map((notification) => (
            <NotificationItem
              key={notification._id}
              notification={notification}
              onClick={() => handleNotificationClick(notification)}
            />
          ))
        ) : (
          <div className="col-span-full flex justify-center">
            <EmptyPage
              imageSrc={NoDataImage}
              imageAlt="No Notifications Found"
              title="No Notifications Yet"
              description="You haven't received any notifications. Once you do, they'll appear here."
              className="max-w-3xl"
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-6 gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Show</span>
          <Select
            value={pageSize.toString()}
            onValueChange={handlePageSizeChange}
          >
            <SelectTrigger className="w-[70px] h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="text-sm text-gray-600">
            {notifications && notifications.totalCount > 0
              ? `of ${notifications.totalCount}`
              : "entries"}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePreviousPage();
                  }}
                  className={
                    !canGoBack
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
              <PaginationItem>
                <span className="text-sm px-3 text-gray-700">
                  Page {pageIndex + 1} of {totalPages || 1}
                </span>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNextPage();
                  }}
                  className={
                    !canGoNext
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
}
