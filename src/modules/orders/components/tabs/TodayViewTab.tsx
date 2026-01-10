import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { SelectField } from "@/my-components/form/SelectField";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { useGetDKVOrdersTableData } from "../../queries/orders.queries";
import { kitchenViewColumns } from "../table/kitchen-view.columns";
import type { DKVTableFilterValueTypes } from "@/modules/orders/types/orders.types";

export default function TodayViewTab() {
  const {
    formState: { errors },
    control,
    watch,
  } = useFormContext<DKVTableFilterValueTypes>();

  const kitchenDate = watch("kitchenDate");
  const deliveryArea = watch("deliveryArea");
  const deliveryWindow = watch("deliveryWindow");

  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const { data: ordersData } = useGetDKVOrdersTableData({
    kitchenDate,
    deliveryArea,
    deliveryWindow,
    pageIndex,
    pageSize,
  });
  const deliveryAreaOptions = mapDeliveryAreasToOptions(getAllDeliveryArea);

  const table = useReactTable({
    data: ordersData?.rows ?? [],
    columns: kitchenViewColumns,
    pageCount: ordersData ? Math.ceil(ordersData.totalCount / pageSize) : 0,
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
      <div>{/* Put the cards in here */}</div>
      <div>{/* Put the second cards in here */}</div>
      <div className="flex flex-col gap-24 pt-32">
        <div className="flex items-start justify-between">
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
          <div></div>
        </div>
        <div className="flex flex-col gap-12">
          <h3 className="font-display">Customer Orders</h3>
          <div className="space-y-3">
            <DataTable
              table={table}
              noDataMessage={
                !kitchenDate
                  ? "Please select a date."
                  : ordersData?.rows.length === 0
                  ? "No orders found."
                  : undefined
              }
            />
            <DataTablePagination table={table} />
          </div>
        </div>
      </div>
    </div>
  );
}
