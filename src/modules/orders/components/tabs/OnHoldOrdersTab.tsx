import { useState } from "react";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import {
  useGetOnHoldOrders,
  useCancelOnHoldTask,
} from "@/modules/orders/queries/orders.queries";
import { onHoldOrdersColumns } from "@/modules/orders/components/table/on-hold-orders.columns";
import { SelectField } from "@/my-components/form/SelectField";
import { useForm } from "react-hook-form";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { Button } from "@/components/ui/button";
import { Ban } from "lucide-react";
import type { OnHoldOrderData } from "@/modules/orders/types/orders.types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";

export default function OnHoldOrdersTab() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [cancelTarget, setCancelTarget] = useState<OnHoldOrderData | null>(
    null,
  );

  const { control, watch } = useForm({
    defaultValues: {
      deliveryArea: "",
      deliveryWindow: "",
    },
  });

  const deliveryArea = watch("deliveryArea");
  const deliveryWindow = watch("deliveryWindow");

  const { data: deliveryAreas } = useGetAllDeliveryArea();
  const deliveryAreaOptions = mapDeliveryAreasToOptions(deliveryAreas);

  const { data, isLoading, isError } = useGetOnHoldOrders({
    deliveryArea: deliveryArea || undefined,
    deliveryWindow: deliveryWindow || undefined,
    pageIndex,
    pageSize,
  });

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "On-Hold Task",
    onClose: () => setCancelTarget(null),
  });

  const cancelMutation = useCancelOnHoldTask();

  const handleCancelConfirm = () => {
    if (!cancelTarget) return;

    cancelMutation.mutate(
      { taskId: cancelTarget._id },
      buildCallbacks("delete", "on-hold task"),
    );
  };

  // Extend columns with action column
  const columnsWithActions = [
    ...onHoldOrdersColumns,
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: { row: { original: OnHoldOrderData } }) => {
        const orders = row.original.orderIds;
        let maxAttempts = 0;
        if (Array.isArray(orders)) {
          for (const order of orders) {
            if (typeof order === "object" && "holdAttempts" in order) {
              maxAttempts = Math.max(maxAttempts, order.holdAttempts || 0);
            }
          }
        }

        if (maxAttempts >= 2) {
          return (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setCancelTarget(row.original)}
            >
              <Ban className="mr-1 h-3 w-3" />
              Cancel
            </Button>
          );
        }

        return (
          <span className="text-xs text-muted-foreground">Rescheduled</span>
        );
      },
    },
  ];

  const table = useReactTable({
    data: data?.rows ?? [],
    columns: columnsWithActions,
    pageCount: data ? Math.ceil(data.totalCount / pageSize) : 0,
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

  return (
    <div className="flex flex-col gap-24">
      <div className="flex items-start justify-between">
        <div className="flex gap-32">
          <SelectField
            name="deliveryArea"
            label="Delivery Area"
            control={control}
            placeholder="All areas"
            options={deliveryAreaOptions}
            width="w-[188px]"
            isClearable
          />
          <SelectField
            name="deliveryWindow"
            label="Delivery Window"
            control={control}
            placeholder="All windows"
            options={[
              { value: "AM", label: "AM" },
              { value: "PM", label: "PM" },
            ]}
            width="w-[188px]"
            isClearable
          />
        </div>
      </div>

      <div className="flex flex-col gap-12">
        <h3 className="font-display">On-Hold Orders</h3>
        <DataTable
          table={table}
          isLoading={isLoading}
          isError={isError}
          errorMessage="Failed to load on-hold orders."
          noDataMessage="No on-hold orders found."
        />
        <DataTablePagination table={table} showSelected={false} />
      </div>

      {/* Cancel Confirmation Dialog */}
      <AlertDialog
        open={!!cancelTarget}
        onOpenChange={(open) => !open && setCancelTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Order & Subscription</AlertDialogTitle>
            <AlertDialogDescription>
              This will cancel all orders in this delivery task and terminate
              the associated subscription(s). All remaining scheduled orders for
              the subscription will also be cancelled. This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Go Back</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancelConfirm}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Cancel Order & Subscription
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
