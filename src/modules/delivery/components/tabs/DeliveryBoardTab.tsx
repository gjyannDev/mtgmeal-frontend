import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SelectField } from "@/my-components/form/SelectField";
import { Spinner } from "@/components/ui/spinner";
import {
  useGetGroupedUnassignedOrders,
  useGetDeliveryTasks,
  useGetAvailableRiders,
  useCreateDeliveryTasksFromGrouping,
  useAssignRider,
  useUpdateTaskStatus,
} from "@/modules/delivery/queries/delivery-board.queries";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import type { DKVTableFilterValueTypes } from "@/modules/orders/types/orders.types";
import type {
  DeliveryTask,
  DeliveryTaskStatus,
  GroupedOrderData,
  RiderProfile,
} from "@/modules/delivery/types/delivery-board.types";
import { DeliveryTaskStatusEnum } from "@/modules/delivery/types/delivery-board.types";
import {
  Package,
  User,
  MapPin,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  Plus,
  UserPlus,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

// ============ Status Badge Component ============
const StatusBadge = ({ status }: { status: DeliveryTaskStatus }) => {
  const statusConfig: Record<
    DeliveryTaskStatus,
    {
      label: string;
      variant: "default" | "secondary" | "destructive" | "outline";
    }
  > = {
    pending: { label: "Pending", variant: "outline" },
    assigned: { label: "Assigned", variant: "secondary" },
    out_for_delivery: { label: "Out for Delivery", variant: "default" },
    completed: { label: "Completed", variant: "default" },
    cancelled: { label: "Cancelled", variant: "destructive" },
  };

  const config = statusConfig[status] ?? { label: status, variant: "outline" };

  return <Badge variant={config.variant}>{config.label}</Badge>;
};

// ============ Grouped Order Card Component ============
const GroupedOrderCard = ({
  group,
  onSelect,
  isSelected,
}: {
  group: GroupedOrderData;
  onSelect: (group: GroupedOrderData) => void;
  isSelected: boolean;
}) => {
  return (
    <Card
      className={`cursor-pointer transition-all hover:shadow-md ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
      onClick={() => onSelect(group)}
    >
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">
              {group.customerName ?? "Unknown Customer"}
            </span>
          </div>
          <Badge variant="secondary">{group.orderCount} orders</Badge>
        </div>
        <div className="space-y-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3" />
            <span>{group.addressLine1 ?? "No address"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            <span>{group.key.deliveryWindow} Window</span>
          </div>
          <div className="flex items-center gap-2">
            <Package className="h-3 w-3" />
            <span>₱{group.totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// ============ Delivery Task Card Component ============
const DeliveryTaskCard = ({
  task,
  riders,
  onAssignRider,
  onUpdateStatus,
  isAssigning,
  isUpdating,
}: {
  task: DeliveryTask;
  riders: RiderProfile[];
  onAssignRider: (taskId: string, riderId: string) => void;
  onUpdateStatus: (taskId: string, status: DeliveryTaskStatus) => void;
  isAssigning: boolean;
  isUpdating: boolean;
}) => {
  const [selectedRider, setSelectedRider] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAssign = () => {
    if (selectedRider) {
      onAssignRider(task._id, selectedRider);
      setIsDialogOpen(false);
      setSelectedRider("");
    }
  };

  const getNextStatus = (): DeliveryTaskStatus | null => {
    switch (task.taskStatus) {
      case DeliveryTaskStatusEnum.Assigned:
        return DeliveryTaskStatusEnum.OutForDelivery;
      case DeliveryTaskStatusEnum.OutForDelivery:
        return DeliveryTaskStatusEnum.Completed;
      default:
        return null;
    }
  };

  const nextStatus = getNextStatus();

  return (
    <Card className="mb-3">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h4 className="font-medium">
              {task.customerName ?? "Unknown Customer"}
            </h4>
            <p className="text-sm text-muted-foreground">
              {task.addressLine ?? "No address"}
            </p>
          </div>
          <StatusBadge status={task.taskStatus} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm mb-3">
          <div className="flex items-center gap-2">
            <Package className="h-3 w-3 text-muted-foreground" />
            <span>{task.orderCount ?? task.orderIds.length} orders</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3 text-muted-foreground" />
            <span>{task.deliveryWindow}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-muted-foreground" />
            <span>{task.deliveryArea}</span>
          </div>
          {task.riderName && (
            <div className="flex items-center gap-2">
              <User className="h-3 w-3 text-muted-foreground" />
              <span>{task.riderName}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          {task.taskStatus === DeliveryTaskStatusEnum.Pending && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="flex-1">
                  <UserPlus className="h-4 w-4 mr-1" />
                  Assign Rider
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Assign Rider to Task</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <Select
                    value={selectedRider}
                    onValueChange={setSelectedRider}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a rider" />
                    </SelectTrigger>
                    <SelectContent>
                      {riders.map((rider) => {
                        const email =
                          typeof rider.userId === "object"
                            ? rider.userId.email
                            : rider.userId;
                        const id =
                          typeof rider.userId === "object"
                            ? rider.userId._id
                            : rider.userId;
                        return (
                          <SelectItem key={id} value={id}>
                            {email} - {rider.deliveryAreas.join(", ")}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={handleAssign}
                    disabled={!selectedRider || isAssigning}
                    className="w-full"
                  >
                    {isAssigning ? <Spinner /> : "Assign Rider"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}

          {nextStatus && (
            <Button
              variant="default"
              size="sm"
              className="flex-1"
              onClick={() => onUpdateStatus(task._id, nextStatus)}
              disabled={isUpdating}
            >
              {isUpdating ? (
                <Spinner />
              ) : nextStatus === DeliveryTaskStatusEnum.OutForDelivery ? (
                <>
                  <Truck className="h-4 w-4 mr-1" />
                  Start Delivery
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Complete
                </>
              )}
            </Button>
          )}

          {task.taskStatus !== DeliveryTaskStatusEnum.Completed &&
            task.taskStatus !== DeliveryTaskStatusEnum.Cancelled && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() =>
                  onUpdateStatus(task._id, DeliveryTaskStatusEnum.Cancelled)
                }
                disabled={isUpdating}
              >
                <XCircle className="h-4 w-4" />
              </Button>
            )}
        </div>
      </CardContent>
    </Card>
  );
};

// ============ Main DeliveryBoardTab Component ============
export default function DeliveryBoardTab() {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext<DKVTableFilterValueTypes>();

  const kitchenDate = watch("kitchenDate");
  const deliveryArea = watch("deliveryArea");
  const deliveryWindow = watch("deliveryWindow");

  const [selectedGroups, setSelectedGroups] = useState<GroupedOrderData[]>([]);
  const [taskStatusFilter, setTaskStatusFilter] = useState<string>("all");

  // Queries
  const { data: deliveryAreasData } = useGetAllDeliveryArea();
  const deliveryAreaOptions = mapDeliveryAreasToOptions(deliveryAreasData);

  const { data: groupedOrdersData, isLoading: isLoadingGrouped } =
    useGetGroupedUnassignedOrders({
      deliveryDate: kitchenDate,
      deliveryArea,
      deliveryWindow,
    });

  const { data: tasksData, isLoading: isLoadingTasks } = useGetDeliveryTasks({
    deliveryDate: kitchenDate,
    deliveryArea,
    deliveryWindow,
    taskStatus:
      taskStatusFilter !== "all"
        ? (taskStatusFilter as DeliveryTaskStatus)
        : undefined,
    pageIndex: 0,
    pageSize: 50,
  });

  const { data: ridersData } = useGetAvailableRiders({
    deliveryArea,
    deliveryWindow,
    isActive: true,
  });

  // Mutations
  const createTasksMutation = useCreateDeliveryTasksFromGrouping();
  const assignRiderMutation = useAssignRider();
  const updateStatusMutation = useUpdateTaskStatus();

  const handleGroupSelect = (group: GroupedOrderData) => {
    setSelectedGroups((prev) => {
      const isSelected = prev.some(
        (g) =>
          g.key.userId === group.key.userId &&
          g.key.addressId === group.key.addressId,
      );
      if (isSelected) {
        return prev.filter(
          (g) =>
            !(
              g.key.userId === group.key.userId &&
              g.key.addressId === group.key.addressId
            ),
        );
      }
      return [...prev, group];
    });
  };

  const handleCreateTasks = () => {
    if (!deliveryArea || !deliveryWindow) {
      toast.error("Please select delivery area and window");
      return;
    }

    createTasksMutation.mutate(
      {
        deliveryDate: kitchenDate,
        deliveryArea,
        deliveryWindow,
      },
      {
        onSuccess: (data) => {
          toast.success(`Created ${data.createdTasks} delivery tasks`);
          setSelectedGroups([]);
        },
        onError: (error) => {
          toast.error(error.message || "Failed to create tasks");
        },
      },
    );
  };

  const handleAssignRider = (taskId: string, riderId: string) => {
    assignRiderMutation.mutate(
      { taskId, body: { riderId } },
      {
        onSuccess: () => toast.success("Rider assigned successfully"),
        onError: (error) =>
          toast.error(error.message || "Failed to assign rider"),
      },
    );
  };

  const handleUpdateStatus = (taskId: string, status: DeliveryTaskStatus) => {
    updateStatusMutation.mutate(
      { taskId, body: { status } },
      {
        onSuccess: () => toast.success("Task status updated"),
        onError: (error) =>
          toast.error(error.message || "Failed to update status"),
      },
    );
  };

  const groupedOrders = groupedOrdersData?.groupedOrders ?? [];
  const tasks = tasksData?.rows ?? [];
  const riders = ridersData?.riders ?? [];

  // Group tasks by status for columns
  const pendingTasks = tasks.filter(
    (t) => t.taskStatus === DeliveryTaskStatusEnum.Pending,
  );
  const assignedTasks = tasks.filter(
    (t) => t.taskStatus === DeliveryTaskStatusEnum.Assigned,
  );
  const outForDeliveryTasks = tasks.filter(
    (t) => t.taskStatus === DeliveryTaskStatusEnum.OutForDelivery,
  );
  const completedTasks = tasks.filter(
    (t) => t.taskStatus === DeliveryTaskStatusEnum.Completed,
  );

  return (
    <div className="flex flex-col gap-6 pt-6">
      {/* Filters */}
      <div className="flex items-start justify-between">
        <div className="flex gap-8">
          <SelectField
            name="deliveryArea"
            label="Delivery Area"
            control={control}
            placeholder="Select area"
            options={deliveryAreaOptions}
            error={errors.deliveryArea?.message}
            width="w-[188px]"
            isClearable
          />
          <SelectField
            name="deliveryWindow"
            label="Delivery Window"
            control={control}
            placeholder="Select window"
            options={[
              { value: "AM", label: "AM" },
              { value: "PM", label: "PM" },
            ]}
            error={errors.deliveryWindow?.message}
            width="w-[188px]"
            isClearable
          />
        </div>
        <div className="flex gap-2">
          <Select value={taskStatusFilter} onValueChange={setTaskStatusFilter}>
            <SelectTrigger className="w-180">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="out_for_delivery">Out for Delivery</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Main Content - Split View */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Panel - Unassigned Orders */}
        <div className="col-span-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Unassigned Orders</CardTitle>
                <Badge variant="secondary">{groupedOrders.length} groups</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 max-h-[600px] overflow-y-auto">
              {isLoadingGrouped ? (
                <div className="flex justify-center py-8">
                  <Spinner />
                </div>
              ) : groupedOrders.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No unassigned delivery orders
                </p>
              ) : (
                <>
                  {groupedOrders.map((group, idx) => (
                    <GroupedOrderCard
                      key={`${group.key.userId}-${group.key.addressId}-${idx}`}
                      group={group}
                      onSelect={handleGroupSelect}
                      isSelected={selectedGroups.some(
                        (g) =>
                          g.key.userId === group.key.userId &&
                          g.key.addressId === group.key.addressId,
                      )}
                    />
                  ))}
                  <Button
                    className="w-full mt-4"
                    onClick={handleCreateTasks}
                    disabled={
                      createTasksMutation.isPending ||
                      !deliveryArea ||
                      !deliveryWindow ||
                      groupedOrders.length === 0
                    }
                  >
                    {createTasksMutation.isPending ? (
                      <Spinner />
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Create Delivery Tasks
                      </>
                    )}
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Delivery Tasks Board */}
        <div className="col-span-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Delivery Tasks</CardTitle>
                <Badge variant="secondary">{tasks.length} tasks</Badge>
              </div>
            </CardHeader>
            <CardContent>
              {isLoadingTasks ? (
                <div className="flex justify-center py-8">
                  <Spinner />
                </div>
              ) : tasks.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No delivery tasks found
                </p>
              ) : (
                <div className="grid grid-cols-4 gap-4">
                  {/* Pending Column */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline">Pending</Badge>
                      <span className="text-sm text-muted-foreground">
                        ({pendingTasks.length})
                      </span>
                    </div>
                    {pendingTasks.map((task) => (
                      <DeliveryTaskCard
                        key={task._id}
                        task={task}
                        riders={riders}
                        onAssignRider={handleAssignRider}
                        onUpdateStatus={handleUpdateStatus}
                        isAssigning={assignRiderMutation.isPending}
                        isUpdating={updateStatusMutation.isPending}
                      />
                    ))}
                  </div>

                  {/* Assigned Column */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary">Assigned</Badge>
                      <span className="text-sm text-muted-foreground">
                        ({assignedTasks.length})
                      </span>
                    </div>
                    {assignedTasks.map((task) => (
                      <DeliveryTaskCard
                        key={task._id}
                        task={task}
                        riders={riders}
                        onAssignRider={handleAssignRider}
                        onUpdateStatus={handleUpdateStatus}
                        isAssigning={assignRiderMutation.isPending}
                        isUpdating={updateStatusMutation.isPending}
                      />
                    ))}
                  </div>

                  {/* Out for Delivery Column */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge>Out for Delivery</Badge>
                      <span className="text-sm text-muted-foreground">
                        ({outForDeliveryTasks.length})
                      </span>
                    </div>
                    {outForDeliveryTasks.map((task) => (
                      <DeliveryTaskCard
                        key={task._id}
                        task={task}
                        riders={riders}
                        onAssignRider={handleAssignRider}
                        onUpdateStatus={handleUpdateStatus}
                        isAssigning={assignRiderMutation.isPending}
                        isUpdating={updateStatusMutation.isPending}
                      />
                    ))}
                  </div>

                  {/* Completed Column */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="default" className="bg-green-600">
                        Completed
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        ({completedTasks.length})
                      </span>
                    </div>
                    {completedTasks.map((task) => (
                      <DeliveryTaskCard
                        key={task._id}
                        task={task}
                        riders={riders}
                        onAssignRider={handleAssignRider}
                        onUpdateStatus={handleUpdateStatus}
                        isAssigning={assignRiderMutation.isPending}
                        isUpdating={updateStatusMutation.isPending}
                      />
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
