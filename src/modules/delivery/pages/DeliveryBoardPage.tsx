import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { MapIcon, Scroll, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { SelectField } from "@/my-components/form/SelectField";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { unAssignedOrdersColumns } from "@/modules/delivery/components/table/unassigned-orders.columns";
import { deliveryTaskColumns } from "@/modules/delivery/components/table/delivery-task.columns";
import {
  useCreateTasksWithoutRider,
  useGetDeliveryTasks,
  useGetUnassignedOrdersList,
} from "@/modules/delivery/queries/delivery-board.queries";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { formatDate } from "@/utils/date.utils";
import { tabTriggerClass } from "@/constants/classNames";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { z } from "zod";

const DeliveryBoardFilterSchema = z.object({
  kitchenDate: z.string().min(1, "Date is required"),
  deliveryArea: z.string().optional(),
  deliveryWindow: z.string().optional(),
});

type DeliveryBoardFilterValues = z.infer<typeof DeliveryBoardFilterSchema>;

export default function DeliveryBoardPage() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [activeTab, setActiveTab] = useState<string>("unassignedOrders");

  const { buildCallbacks } = useMutationCallbacks({ entityName: "Tasks" });

  const form = useForm<DeliveryBoardFilterValues>({
    resolver: zodResolver(DeliveryBoardFilterSchema),
    defaultValues: {
      kitchenDate: formatDate(new Date()),
      deliveryArea: "",
      deliveryWindow: "",
    },
  });

  const {
    formState: { errors },
    control,
    watch,
    trigger,
  } = form;

  const kitchenDate = watch("kitchenDate");
  const deliveryArea = watch("deliveryArea");
  const deliveryWindow = watch("deliveryWindow");

  const { mutate: createTasks, isPending: isCreating } =
    useCreateTasksWithoutRider();

  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const {
    data: unassignedOrdersData,
    isLoading: isUnassignedLoading,
    isError: isUnassignedError,
  } = useGetUnassignedOrdersList({
    deliveryDate: kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  });
  const {
    data: deliveryTaskData,
    isLoading: isDeliveryTaskLoading,
    isError: isDeliveryTaskError,
  } = useGetDeliveryTasks({
    deliveryDate: kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  });

  const deliveryAreaOptions = mapDeliveryAreasToOptions(getAllDeliveryArea);

  const unAssignedOrdersTable = useReactTable({
    data: unassignedOrdersData?.rows ?? [],
    columns: unAssignedOrdersColumns,
    pageCount: unassignedOrdersData
      ? Math.ceil(unassignedOrdersData.totalCount / pageSize)
      : 0,
    state: { pagination: { pageIndex, pageSize } },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      setPageIndex(newState.pageIndex);
      setPageSize(newState.pageSize);
    },
  });

  const deliveryTaskTable = useReactTable({
    data: deliveryTaskData?.rows ?? [],
    columns: deliveryTaskColumns,
    pageCount: deliveryTaskData
      ? Math.ceil(deliveryTaskData.totalCount / pageSize)
      : 0,
    state: { pagination: { pageIndex, pageSize } },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      setPageIndex(newState.pageIndex);
      setPageSize(newState.pageSize);
    },
  });

  const isTableEmpty =
    !unassignedOrdersData || unassignedOrdersData.totalCount === 0;

  const handleCreateTasks = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const isValid = await trigger(["kitchenDate"]);
    if (!isValid) return;

    createTasks(
      {
        deliveryDate: kitchenDate,
        ...(deliveryArea && { deliveryArea }),
        ...(deliveryWindow && { deliveryWindow }),
      },
      buildCallbacks("create", "Delivery tasks"),
    );
  };

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6">
      <Helmet>
        <title>Delivery Board | MTG Meal</title>
      </Helmet>
      {/* Filters */}
      <div className="flex flex-col gap-24 sm:flex-row sm:justify-between sm:items-end">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-24">
          <DateSelectField
            name="kitchenDate"
            label="Delivery Date"
            control={control}
            error={errors.kitchenDate?.message}
          />
          <div className="flex flex-row gap-2">
            <SelectField
              name="deliveryArea"
              label="Delivery Area"
              control={control}
              placeholder="Select area"
              options={deliveryAreaOptions}
              error={errors.deliveryArea?.message}
              className="flex-1 sm:flex-none"
              width="w-full sm:w-[188px]"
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
              className="flex-1 sm:flex-none"
              width="w-full sm:w-[188px]"
              isClearable
            />
          </div>
        </div>
        <Button
          type="button"
          size="sm2"
          className="w-full sm:w-auto"
          onClick={(e) => handleCreateTasks(e)}
          disabled={isCreating || activeTab === "deliveryTask" || isTableEmpty}
        >
          <MapIcon />
          {isCreating ? "Creating..." : "Create Tasks"}
        </Button>
      </div>

      {/* Tabs */}
      <div className="space-y-3">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          defaultValue="unassignedOrders"
        >
          <TabsList className="flex gap-6 bg-transparent justify-start border-none shadow-none p-0">
            <TabsTrigger
              key="unassignedOrders"
              value="unassignedOrders"
              className={tabTriggerClass}
            >
              <Scroll />
              Unassigned Orders
            </TabsTrigger>
            <TabsTrigger
              key="deliveryTask"
              value="deliveryTask"
              className={tabTriggerClass}
            >
              <Truck />
              Delivery Task
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="unassignedOrders"
            className="flex flex-col gap-4 mt-4"
          >
            <h3 className="font-display font-semibold">
              Unassigned Orders Table
            </h3>
            <DataTable
              table={unAssignedOrdersTable}
              isLoading={isUnassignedLoading}
              isError={isUnassignedError}
              errorMessage="Failed to load unassigned orders."
              noDataMessage={!kitchenDate ? "Please select a date." : undefined}
            />
            <DataTablePagination
              table={unAssignedOrdersTable}
              showSelected={false}
            />
          </TabsContent>
          <TabsContent
            value="deliveryTask"
            className="flex flex-col gap-4 mt-4"
          >
            <h3 className="font-display font-semibold">Delivery Task Table</h3>
            <DataTable
              table={deliveryTaskTable}
              isLoading={isDeliveryTaskLoading}
              isError={isDeliveryTaskError}
              errorMessage="Failed to load delivery tasks."
              noDataMessage={!kitchenDate ? "Please select a date." : undefined}
            />
            <DataTablePagination
              table={deliveryTaskTable}
              showSelected={false}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
