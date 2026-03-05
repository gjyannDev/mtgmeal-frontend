import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DateSelectField } from "@/my-components/date/DateSelectField";
import { SelectField } from "@/my-components/form/SelectField";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  type ColumnFiltersState,
  type SortingState,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { DownloadIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { DataTable } from "../../../my-components/ui/data-table";
import { salesColumns } from "../components/sales-table/sale-transactions.column";
import { SaleTransactionsSchema } from "../sales.schema";
import { useGetSalesTransactions } from "@/modules/sales/queries/sales.queries";

export default function SalesTransactionsPage() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const form = useForm({
    resolver: zodResolver(SaleTransactionsSchema),
    defaultValues: {
      transactionDate: "",
      paymentMethodUsed: "",
    },
  });

  const {
    watch,
    control,
    formState: { errors },
  } = form;

  const transactionDate = watch("transactionDate");
  const paymentMethodUsed = watch("paymentMethodUsed");

  const {
    data: saleTransactions,
    isLoading: isSalesLoading,
    isError: isSalesError,
  } = useGetSalesTransactions({
    transactionDate,
    paymentMethodUsed,
    pageIndex,
    pageSize,
  });

  const table = useReactTable({
    data: saleTransactions?.rows ?? [],
    columns: salesColumns,
    getCoreRowModel: getCoreRowModel(),
    pageCount: saleTransactions
      ? Math.ceil(saleTransactions.totalCount / pageSize)
      : 0,
    manualPagination: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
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
    state: {
      sorting,
      columnFilters,
      pagination: { pageIndex, pageSize },
    },
  });

  return (
    <section className="flex flex-col gap-24">
      <Helmet>
        <title>Sales Transactions | MTG Meal</title>
      </Helmet>
      <div className="flex justify-between items-center">
        <div className="flex items-center py-4 gap-40">
          <div className="flex flex-col justify-self-start">
            <label className="text-sm text-gray-500 invisible">Search</label>
            <Input
              placeholder="Filter name..."
              value={
                (table.getColumn("customerName")?.getFilterValue() as string) ??
                ""
              }
              onChange={(event) =>
                table
                  .getColumn("customerName")
                  ?.setFilterValue(event.target.value)
              }
              className="max-w-sm"
            />
          </div>
          <div className="flex gap-24">
            <DateSelectField
              control={control}
              label="Transaction Date"
              name="transactionDate"
              error={errors.transactionDate?.message}
            />
            <SelectField
              name="paymentMethodUsed"
              label="Payment Method"
              control={control}
              placeholder="Select payment method"
              options={[
                { value: "gcash", label: "Gcash" },
                { value: "paymaya", label: "Paymaya" },
                { value: "card", label: "Card" },
                { value: "qrph", label: "Qrph" },
              ]}
              error={errors.paymentMethodUsed?.message}
              width="w-[188px]"
              isClearable
            />
          </div>
        </div>
        <Button
          data-testid="export-cv-transactions"
          size="sm2"
          type="button"
          className="hidden"
        >
          <DownloadIcon />
          Export CSV
        </Button>
      </div>
      <div className="space-y-3">
        <DataTable
          table={table}
          isLoading={isSalesLoading}
          isError={isSalesError}
          errorMessage="Failed to load sales transactions."
        />
        <DataTablePagination table={table} showSelected={false} />
      </div>
    </section>
  );
}
