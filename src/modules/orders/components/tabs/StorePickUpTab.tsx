import { Button } from "@/components/ui/button";
import { storePickUpColumns } from "@/modules/orders/components/table/store-pickup.columns";
import { useGetUnassignedPickUpOrdersTable } from "@/modules/orders/queries/delivery-board.queries";
import { PickUpFilterSchema } from "@/modules/orders/types/delivery-board.types";
import type { DKVTableFilterValueTypes } from "@/modules/orders/types/orders.types";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { SelectField } from "@/my-components/form/SelectField";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useState } from "react";
import { useForm, useFormContext } from "react-hook-form";

export default function StorePickUpTab() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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

  const { data: storePickUpOrdersData, isLoading: isLoadingGrouped } =
    useGetUnassignedPickUpOrdersTable({
      deliveryDate: kitchenDate,
      deliveryArea,
      deliveryWindow,
      pageIndex,
      pageSize,
    });
  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();

  const deliveryAreaOptions = mapDeliveryAreasToOptions(getAllDeliveryArea);

  const pickUpOrdersTable = useReactTable({
    data: storePickUpOrdersData?.rows ?? [],
    columns: storePickUpColumns,
    pageCount: storePickUpOrdersData
      ? Math.ceil(storePickUpOrdersData.totalCount / pageSize)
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

  return (
    <div>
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
          <Button size="sm2" type="submit">
            Mark us Pickup
          </Button>
        </div>
        <div className="space-y-3">
          <DataTable
            table={pickUpOrdersTable}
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
