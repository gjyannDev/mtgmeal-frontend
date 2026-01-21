import {
  useDownloadLabelsPdf,
  useGetAvailableRidersOptions,
  useGetDeliveryTasks,
  useGetUnassignedOrdersList,
} from "@/modules/delivery/queries/delivery-board.queries";
import type { DKVTableFilterValueTypes } from "@/modules/orders/types/orders.types";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { SelectField } from "@/my-components/form/SelectField";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { useState } from "react";
import { useForm, useFormContext } from "react-hook-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusIcon, Printer, Scroll, Truck } from "lucide-react";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { tabTriggerClass } from "@/constants/classNames";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { unAssignedOrdersColumns } from "@/modules/delivery/components/table/unassigned-orders.columns";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AssignRiderModal from "@/modules/delivery/components/modals/AssignRiderModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { AssignedRiderFilterSchema } from "@/modules/delivery/types/delivery-board.types";
import { deliveryTaskColumns } from "@/modules/delivery/components/table/delivery-task.columns";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";

export default function DeliveryBoardTab2() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("unassignedOrders");
  const [isGenerateLabelOpen, setIsGenerateLabelOpen] = useState(false);

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Labels",
    onClose: () => setIsGenerateLabelOpen(false),
  });

  const form = useForm({
    resolver: zodResolver(AssignedRiderFilterSchema),
    defaultValues: {
      deliveryArea: undefined,
      deliveryWindow: undefined,
    },
  });

  const {
    formState: { errors },
    control,
    watch: watchFilter,
    trigger,
  } = form;

  const { watch: watchKitchenDate } =
    useFormContext<DKVTableFilterValueTypes>();

  const kitchenDate = watchKitchenDate("kitchenDate");
  const deliveryArea = watchFilter("deliveryArea");
  const deliveryWindow = watchFilter("deliveryWindow");

  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const { data: unassignedOrdersData, isLoading: isLoadingGrouped } =
    useGetUnassignedOrdersList({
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
    <div className="flex flex-col gap-24">
      <div className="flex justify-between pt-12 items-end">
        <div className="flex gap-32">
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
              description={`Generate Label for ${deliveryTaskData?.totalCount} order${(deliveryTaskData?.totalCount ?? 0 > 1) ? "s" : ""}`}
              confirmText="Confirm"
              cancelText="Cancel"
              variant="default"
              onConfirm={handleGenerateLabel}
            />
          </>
        )}
      </div>
      <div className="space-y-3">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          defaultValue="unassignedOrders"
        >
          <TabsList className="flex gap-24 bg-transparent justify-between border-none shadow-none p-0 ">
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
            className="flex flex-col gap-12"
          >
            <h3 className="font-display">Unassigned Orders Table</h3>
            <DataTable
              table={unAssignedOrdersTable}
              noDataMessage={!kitchenDate ? "Please select a date." : undefined}
            />
            <DataTablePagination table={unAssignedOrdersTable} />
          </TabsContent>
          <TabsContent value="deliveryTask" className="flex flex-col gap-12">
            <h3 className="font-display">Delivery Task Table</h3>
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
