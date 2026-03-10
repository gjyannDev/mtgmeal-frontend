import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import {
  MessageCircle,
  MessageSquare,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { SelectField } from "@/my-components/form/SelectField";
import { FeedbackDetailsDialog } from "../../components/dialog/FeedbackDetailsDialog";
import { getCustomerColumns } from "../../components/table/customer.columns";
import { getFeedbackColumns } from "../../components/table/feedback.columns";
import {
  useGetAllFeedbacks,
  useGetCustomerStats,
  useUpdateFeedbackStatus,
} from "../../queries/customer-feedback.queries";
import { useGetAllCustomers } from "../../queries/user.queries";
import { useCancelSubscription } from "@/modules/orders/queries/orders.queries";
import type {
  CustomerFeedback,
  FeedbackStatus,
} from "../../types/customer-feedback.types";
import { CustomerStatCard } from "@/modules/user/components/cards/CustomerStatsCard";
import type { SubscriptionWithUser } from "@/modules/orders/types/orders.types";
import { CancelSubscriptionAdmin } from "@/modules/user/components/dialog/CancelSubscriptionDialogAdmin";
import { useGetAllMealPlanCategory } from "@/modules/meal-plans/queries/meal.plan.queries";
import { mapMealPlanNameToOptions } from "@/utils/select-options.utils";

const SUBSCRIPTION_STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "cancelled", label: "Cancelled" },
  { value: "completed", label: "Completed" },
];

export default function CustomerPage() {
  const [activeTab, setActiveTab] = useState("customers");

  // Customer tab state
  const [customerPageIndex, setCustomerPageIndex] = useState(0);
  const [customerPageSize, setCustomerPageSize] = useState(10);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] =
    useState<SubscriptionWithUser | null>(null);

  // Customer filter form
  const filterForm = useForm({
    defaultValues: {
      search: "",
      mealPlanName: "",
      subscriptionStatus: "",
    },
  });

  const { watch, control } = filterForm;
  const search = watch("search");
  const mealPlanName = watch("mealPlanName");
  const subscriptionStatus = watch("subscriptionStatus");

  // Feedback tab state
  const [feedbackPageIndex, setFeedbackPageIndex] = useState(0);
  const [feedbackPageSize, setFeedbackPageSize] = useState(10);
  const [feedbackColumnFilters, setFeedbackColumnFilters] =
    useState<ColumnFiltersState>([]);
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
  const [selectedFeedback, setSelectedFeedback] =
    useState<CustomerFeedback | null>(null);

  // Queries
  const { data: stats } = useGetCustomerStats();
  const { data: mealPlanCategories } = useGetAllMealPlanCategory();
  const {
    data: customersData,
    isLoading: isCustomersLoading,
    isError: isCustomersError,
  } = useGetAllCustomers({
    page: customerPageIndex + 1,
    limit: customerPageSize,
    search,
    mealPlanName,
    subscriptionStatus,
  });
  const {
    data: feedbacksData,
    isLoading: isFeedbacksLoading,
    isError: isFeedbacksError,
  } = useGetAllFeedbacks({
    pageIndex: feedbackPageIndex,
    pageSize: feedbackPageSize,
  });

  // Mutations
  const cancelSubscription = useCancelSubscription();
  const updateFeedbackStatus = useUpdateFeedbackStatus();

  // Handlers
  const handleCancelSubscription = (subscriptionId: string) => {
    const subscription = (customersData?.subscriptions ?? []).find(
      (s) => s._id === subscriptionId,
    );

    if (subscription) {
      setSelectedCustomer(subscription);
      setCancelDialogOpen(true);
    }
  };

  const handleConfirmCancelSubscription = () => {
    if (selectedCustomer?._id) {
      cancelSubscription.mutate(selectedCustomer._id, {
        onSuccess: () => {
          toast.success("Subscription cancelled successfully");
          setCancelDialogOpen(false);
          setSelectedCustomer(null);
        },
        onError: () => {
          toast.error("Failed to cancel subscription");
        },
      });
    }
  };

  const handleViewFeedbackDetails = (feedback: CustomerFeedback) => {
    setSelectedFeedback(feedback);
    setFeedbackDialogOpen(true);
  };

  const handleUpdateFeedbackStatus = (id: string, status: FeedbackStatus) => {
    updateFeedbackStatus.mutate(
      { id, payload: { status } },
      {
        onSuccess: () => {
          toast.success("Feedback status updated");
          setSelectedFeedback((prev) => (prev ? { ...prev, status } : null));
        },
        onError: () => {
          toast.error("Failed to update feedback status");
        },
      },
    );
  };

  // Column definitions
  const customerColumns = useMemo(
    () =>
      getCustomerColumns({
        onCancelSubscription: handleCancelSubscription,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [customersData],
  );

  const feedbackColumns = useMemo(
    () =>
      getFeedbackColumns({
        onViewDetails: handleViewFeedbackDetails,
      }),
    [],
  );

  // Tables
  const customerTable = useReactTable({
    data: customersData?.subscriptions ?? [],
    columns: customerColumns,
    pageCount: customersData?.pagination
      ? Math.ceil(customersData.pagination.total / customerPageSize)
      : 0,
    state: {
      pagination: { pageIndex: customerPageIndex, pageSize: customerPageSize },
    },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({
              pageIndex: customerPageIndex,
              pageSize: customerPageSize,
            })
          : updater;
      setCustomerPageIndex(newState.pageIndex);
      setCustomerPageSize(newState.pageSize);
    },
  });

  const feedbackTable = useReactTable({
    data: feedbacksData?.rows ?? [],
    columns: feedbackColumns,
    pageCount: feedbacksData?.totalCount
      ? Math.ceil(feedbacksData.totalCount / feedbackPageSize)
      : 0,
    state: {
      columnFilters: feedbackColumnFilters,
      pagination: { pageIndex: feedbackPageIndex, pageSize: feedbackPageSize },
    },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: setFeedbackColumnFilters,
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({
              pageIndex: feedbackPageIndex,
              pageSize: feedbackPageSize,
            })
          : updater;
      setFeedbackPageIndex(newState.pageIndex);
      setFeedbackPageSize(newState.pageSize);
    },
  });

  return (
    <div className="flex flex-col gap-6">
      <Helmet>
        <title>Customers | MTG Meal</title>
      </Helmet>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-stretch">
        <CustomerStatCard
          title="Total Customers"
          value={stats?.totalCustomers ?? 0}
          subtitle="Registered users"
          icon={Users}
        />
        <CustomerStatCard
          title="Active Subscriptions"
          value={stats?.activeSubscriptions ?? 0}
          subtitle="Currently active plans"
          icon={Wallet}
        />
        <CustomerStatCard
          title="Total Feedbacks"
          value={stats?.totalFeedbacks ?? 0}
          subtitle="Customer submissions"
          icon={MessageSquare}
        />
      </div>
      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex gap-24 bg-transparent justify-between border-none shadow-none p-0 ">
          <TabsTrigger
            key="customers"
            value="customers"
            className="p-0 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary transition-colors rounded-none"
          >
            <User />
            Customers
          </TabsTrigger>
          <TabsTrigger
            key="feedback"
            value="feedback"
            className="p-0 border-b-2 border-transparent data-[state=active]:border-b-primary data-[state=active]:text-primary transition-colors rounded-none"
          >
            <MessageCircle />
            Customer Feedbacks
          </TabsTrigger>
        </TabsList>
        {/* Customers Tab */}
        <TabsContent value="customers">
          <div className="flex flex-col gap-24">
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 items-end w-full lg:w-1/2">
              <div className="flex flex-col w-full sm:flex-1 sm:min-w-40">
                <label className="text-sm text-gray-500 invisible">
                  Search
                </label>
                <Input
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(event) =>
                    filterForm.setValue("search", event.target.value)
                  }
                />
              </div>
              <div className="w-full sm:flex-1 sm:min-w-36">
                <SelectField
                  name="mealPlanName"
                  label="Meal Plan"
                  control={control}
                  placeholder="All Plans"
                  options={mapMealPlanNameToOptions(mealPlanCategories)}
                  isClearable
                  fullWidth
                />
              </div>
              <div className="w-full sm:flex-1 sm:min-w-36">
                <SelectField
                  name="subscriptionStatus"
                  label="Status"
                  control={control}
                  placeholder="All Statuses"
                  options={SUBSCRIPTION_STATUS_OPTIONS}
                  isClearable
                  fullWidth
                />
              </div>
            </div>
            <div className="space-y-3">
              <DataTable
                table={customerTable}
                isLoading={isCustomersLoading}
                isError={isCustomersError}
                errorMessage="Failed to load customers."
                noDataMessage={
                  customersData?.subscriptions.length === 0
                    ? "No customers found."
                    : undefined
                }
              />
              <DataTablePagination table={customerTable} />
            </div>
          </div>
        </TabsContent>

        {/* Feedback Tab */}
        <TabsContent value="feedback" className="space-y-4">
          <div className="flex items-center py-4">
            <Input
              placeholder="Filter by customer name..."
              value={
                (feedbackTable
                  .getColumn("customerName")
                  ?.getFilterValue() as string) ?? ""
              }
              onChange={(event) =>
                feedbackTable
                  .getColumn("customerName")
                  ?.setFilterValue(event.target.value)
              }
              className="max-w-sm"
            />
          </div>
          <div className="space-y-3">
            <DataTable
              table={feedbackTable}
              isLoading={isFeedbacksLoading}
              isError={isFeedbacksError}
              errorMessage="Failed to load feedbacks."
              noDataMessage={
                feedbacksData?.rows.length === 0
                  ? "No feedback found."
                  : undefined
              }
            />
            <DataTablePagination table={feedbackTable} />
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <CancelSubscriptionAdmin
        open={cancelDialogOpen}
        onClose={() => {
          setCancelDialogOpen(false);
          setSelectedCustomer(null);
        }}
        onConfirm={handleConfirmCancelSubscription}
        isLoading={cancelSubscription.isPending}
        customerEmail={
          selectedCustomer && typeof selectedCustomer.userId === "object"
            ? selectedCustomer.userId.isAnonymized
              ? "Deleted User"
              : selectedCustomer.userId.email
            : undefined
        }
      />

      <FeedbackDetailsDialog
        feedback={selectedFeedback}
        open={feedbackDialogOpen}
        onClose={() => {
          setFeedbackDialogOpen(false);
          setSelectedFeedback(null);
        }}
        onUpdateStatus={handleUpdateFeedbackStatus}
        isUpdating={updateFeedbackStatus.isPending}
      />
    </div>
  );
}
