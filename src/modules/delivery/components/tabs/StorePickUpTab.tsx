import { Button } from "@/components/ui/button";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { storePickUpColumns } from "@/modules/delivery/components/table/store-pickup.columns";
import {
  useGetUnassignedPickUpOrdersTable,
  useMarkMultipleOrdersAsPickedUp,
} from "@/modules/delivery/queries/delivery-board.queries";
import { PickUpFilterSchema } from "@/modules/delivery/delivery.schema";
import type { DKVTableFilterValueTypes } from "@/modules/orders/types/orders.types";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { SelectField } from "@/my-components/form/SelectField";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { useState } from "react";
import { useForm, useFormContext } from "react-hook-form";
import { TableSearchInput } from "@/my-components/input/TableSearchInput";

export default function StorePickUpTab() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Orders",
    onClose: () => setIsDialogOpen(false),
  });

  const form = useForm({
    resolver: zodResolver(PickUpFilterSchema),
    defaultValues: {
      deliveryArea: undefined,
      deliveryWindow: undefined,
    },
  });

  const {
    formState: { errors },
    control,
    watch: watchFilter,
  } = form;

  const { watch: watchKitchenDate } =
    useFormContext<DKVTableFilterValueTypes>();

  const kitchenDate = watchKitchenDate("kitchenDate");
  const deliveryArea = watchFilter("deliveryArea");
  const deliveryWindow = watchFilter("deliveryWindow");

  const {
    data: storePickUpOrdersData,
    isLoading: isPickUpLoading,
    isError: isPickUpError,
  } = useGetUnassignedPickUpOrdersTable({
    deliveryDate: kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  });
  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const { mutate: markAsPickup } = useMarkMultipleOrdersAsPickedUp();

  const deliveryAreaOptions = mapDeliveryAreasToOptions(getAllDeliveryArea);

  const pickUpOrdersTable = useReactTable({
    data: storePickUpOrdersData?.rows ?? [],
    columns: storePickUpColumns,
    pageCount: storePickUpOrdersData
      ? Math.ceil(storePickUpOrdersData.totalCount / pageSize)
      : 0,
    state: { pagination: { pageIndex, pageSize }, columnFilters },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      setPageIndex(newState.pageIndex);
      setPageSize(newState.pageSize);
    },
  });

  const selectedRows = pickUpOrdersTable.getSelectedRowModel().rows;
  const count = selectedRows.length;

  const handleMarkAsPickUp = () => {
    const selectedPayments = selectedRows.map((r) => r.original);
    const selectedOrdersId = selectedPayments.map((r) => r._id);

    markAsPickup(
      selectedOrdersId,
      buildCallbacks("Update", selectedPayments.length.toString()),
    );
  };

  return (
    <div>
      <CustomDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Marking Order As Pickup"
        description={`Are you sure you want to mark ${count} order${count > 1 ? "s" : ""} as picked up?`}
        confirmText="Confirm"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleMarkAsPickUp}
      />
      <div className="flex flex-col gap-24">
        <div className="flex justify-between pt-12 items-end">
          <div className="flex gap-12">
            <div className="flex gap-12">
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
            <TableSearchInput
              column={pickUpOrdersTable.getColumn("saleTransactionId")}
              placeholder="Search customer name..."
              debounce={300}
              className="max-w-sm w-[272px] self-end"
            />
          </div>
          <Button
            size="sm2"
            type="submit"
            onClick={() => setIsDialogOpen(true)}
            disabled={count === 0}
          >
            Mark as Pickup
          </Button>
        </div>
        <div className="space-y-3">
          <DataTable
            table={pickUpOrdersTable}
            isLoading={isPickUpLoading}
            isError={isPickUpError}
            errorMessage="Failed to load pickup orders."
            noDataMessage={
              storePickUpOrdersData?.rows.length === 0
                ? "No items found."
                : undefined
            }
          />
          <DataTablePagination table={pickUpOrdersTable} />
        </div>
      </div>
    </div>
  );
}
