import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { PlusIcon, Printer, Scroll, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { SelectField } from "@/my-components/form/SelectField";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";

import AssignRiderModal from "@/modules/delivery/components/modals/AssignRiderModal";
import { unAssignedOrdersColumns } from "@/modules/delivery/components/table/unassigned-orders.columns";
import { deliveryTaskColumns } from "@/modules/delivery/components/table/delivery-task.columns";

import {
  useDownloadLabelsPdf,
  useGetAvailableRidersOptions,
  useGetDeliveryTasks,
  useGetUnassignedOrdersList,
} from "@/modules/delivery/queries/delivery-board.queries";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { formatDate } from "@/utils/date.utils";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";

import { tabTriggerClass } from "@/constants/classNames";
import { AssignedRiderFilterSchema } from "@/modules/delivery/types/delivery-board.types";
import { z } from "zod";

const DeliveryBoardFilterSchema = AssignedRiderFilterSchema.extend({
  kitchenDate: z.string().min(1, "Date is required"),
});

type DeliveryBoardFilterValues = z.infer<typeof DeliveryBoardFilterSchema>;

export default function DeliveryBoardPage() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("unassignedOrders");
  const [isGenerateLabelOpen, setIsGenerateLabelOpen] = useState(false);

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Labels",
    onClose: () => setIsGenerateLabelOpen(false),
  });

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

  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const { data: unassignedOrdersData } = useGetUnassignedOrdersList({
    deliveryDate: kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  });
  const { data: riderOptions } = useGetAvailableRidersOptions({
    deliveryArea,
    deliveryWindow,
    isActive: true,
  });
  const { data: deliveryTaskData } = useGetDeliveryTasks({
    deliveryDate: kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  });
  const { mutate: generateLabel } = useDownloadLabelsPdf();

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

  const handleAssignRiderOpenModal = async (
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    e.preventDefault();

    const isValid = await trigger(["deliveryArea", "deliveryWindow"]);

    if (!isValid) return;

    setIsDialogOpen(true);
  };

  const handleOnClickGenerateLabel = async () => {
    const isValid = await trigger(["deliveryArea", "deliveryWindow"]);

    if (!isValid) return;

    setIsGenerateLabelOpen(true);
  };

  const handleGenerateLabel = async () => {
    generateLabel(
      {
        deliveryDate: kitchenDate,
        deliveryArea,
        deliveryWindow,
      },
      buildCallbacks("Created", deliveryTaskData?.totalCount.toString() ?? ""),
    );
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Filters */}
      <div className="flex justify-between items-end">
        <div className="flex gap-4">
          <DateSelectField
            name="kitchenDate"
            label="Delivery Date"
            control={control}
            error={errors.kitchenDate?.message}
          />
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
        {activeTab !== "deliveryTask" ? (
          <div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  type="button"
                  size="sm2"
                  onClick={(e) => handleAssignRiderOpenModal(e)}
                >
                  <PlusIcon />
                  Assign Rider
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle>Assign Rider to Tasks</DialogTitle>
                </DialogHeader>

                <AssignRiderModal
                  riders={riderOptions ?? []}
                  deliveryDate={kitchenDate}
                  deliveryArea={deliveryArea}
                  deliveryWindow={deliveryWindow}
                  onClose={() => setIsDialogOpen(false)}
                />
              </DialogContent>
            </Dialog>
          </div>
        ) : (
          <>
            <Button
              size="sm2"
              type="button"
              onClick={handleOnClickGenerateLabel}
            >
              <Printer />
              Generate Labels
            </Button>
            <CustomDialog
              open={isGenerateLabelOpen}
              onOpenChange={setIsGenerateLabelOpen}
              title="Generating Label With QRCode"
              description={`Generate Label for ${deliveryTaskData?.totalCount} order${(deliveryTaskData?.totalCount ?? 0) > 1 ? "s" : ""}`}
              confirmText="Confirm"
              cancelText="Cancel"
              variant="default"
              onConfirm={handleGenerateLabel}
            />
          </>
        )}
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
              noDataMessage={!kitchenDate ? "Please select a date." : undefined}
            />
            <DataTablePagination table={unAssignedOrdersTable} />
          </TabsContent>
          <TabsContent
            value="deliveryTask"
            className="flex flex-col gap-4 mt-4"
          >
            <h3 className="font-display font-semibold">Delivery Task Table</h3>
            <DataTable
              table={deliveryTaskTable}
              noDataMessage={!kitchenDate ? "Please select a date." : undefined}
            />
            <DataTablePagination table={deliveryTaskTable} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
