import { useState } from "react";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useGetDeliveredOrders } from "@/modules/orders/queries/orders.queries";
import { deliveredOrdersColumns } from "@/modules/orders/components/table/delivered-orders.columns";
import { SelectField } from "@/my-components/form/SelectField";
import { useForm } from "react-hook-form";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";

export default function DeliveredOrdersTab() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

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

  const { data, isLoading, isError } = useGetDeliveredOrders({
    deliveryArea: deliveryArea || undefined,
    deliveryWindow: deliveryWindow || undefined,
    pageIndex,
    pageSize,
  });

  const table = useReactTable({
    data: data?.rows ?? [],
    columns: deliveredOrdersColumns,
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
        <h3 className="font-display">Delivered Orders</h3>
        <DataTable
          table={table}
          isLoading={isLoading}
          isError={isError}
          errorMessage="Failed to load delivered orders."
          noDataMessage="No delivered orders found."
        />
        <DataTablePagination table={table} showSelected={false} />
      </div>
    </div>
  );
}
