import { useState } from "react";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useGetCancellationRequests } from "@/modules/orders/queries/orders.queries";
import { cancellationRequestsColumns } from "@/modules/orders/components/table/cancellation-requests.columns";
import { SelectField } from "@/my-components/form/SelectField";
import { useForm } from "react-hook-form";
import { CancellationRequestStatusEnum } from "@/modules/orders/orders.schema";

const statusOptions = [
  { value: CancellationRequestStatusEnum.Pending, label: "Pending" },
  { value: CancellationRequestStatusEnum.Approved, label: "Approved" },
  { value: CancellationRequestStatusEnum.Rejected, label: "Rejected" },
];

export default function CancellationRequestsTab() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { control, watch } = useForm({
    defaultValues: {
      status: "",
    },
  });

  const status = watch("status");

  const { data, isLoading, isError } = useGetCancellationRequests({
    status: status || undefined,
    pageIndex,
    pageSize,
  });

  const table = useReactTable({
    data: data?.rows ?? [],
    columns: cancellationRequestsColumns,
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
            name="status"
            label="Status"
            control={control}
            placeholder="All statuses"
            options={statusOptions}
            width="w-[188px]"
            isClearable
          />
        </div>
      </div>

      <div className="flex flex-col gap-12">
        <h3 className="font-display">Cancellation Requests</h3>
        <DataTable
          table={table}
          isLoading={isLoading}
          isError={isError}
          errorMessage="Failed to load cancellation requests."
          noDataMessage="No cancellation requests found."
        />
        <DataTablePagination table={table} showSelected={false} />
      </div>
    </div>
  );
}
