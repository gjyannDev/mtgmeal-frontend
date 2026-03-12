import { Helmet } from "react-helmet-async";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FileDown, FileText } from "lucide-react";
import { DataTable } from "../../../my-components/ui/data-table";
import { salesColumns } from "../components/sales-table/sale-transactions.column";
import { SaleTransactionsSchema } from "../sales.schema";
import { useGetSalesTransactions } from "@/modules/sales/queries/sales.queries";
import {
  exportSalesCSV,
  handleDownloadPdfreport,
} from "@/modules/sales/utils/download.utils";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";

export default function SalesTransactionsPage() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [isExportCSVConfirmOpen, setIsExportCSVConfirmOpen] = useState(false);
  const [isExportReportConfirmOpen, setIsExportReportConfirmOpen] =
    useState(false);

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
      <div className="flex flex-wrap items-end gap-3 py-4 sm:gap-6">
        <div className="w-full sm:w-auto">
          <label className="text-sm text-gray-500 invisible block">
            Search
          </label>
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
            className="w-full sm:max-w-sm"
          />
        </div>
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
          width="w-full sm:w-[240px]"
          isClearable
        />
        <div className="flex items-end gap-12 ml-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExportCSVConfirmOpen(true)}
            disabled={!saleTransactions?.rows?.length}
          >
            <FileDown className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button
            size="sm"
            onClick={() => setIsExportReportConfirmOpen(true)}
            disabled={!saleTransactions?.rows?.length}
          >
            <FileText className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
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

      <CustomDialog
        open={isExportCSVConfirmOpen}
        onOpenChange={setIsExportCSVConfirmOpen}
        title="Export Sales CSV?"
        description="This will export the current sales transactions to a CSV file."
        confirmText="Export"
        cancelText="Cancel"
        variant="default"
        onConfirm={() => {
          setIsExportCSVConfirmOpen(false);
          exportSalesCSV(saleTransactions?.rows ?? []);
        }}
      />

      <CustomDialog
        open={isExportReportConfirmOpen}
        onOpenChange={setIsExportReportConfirmOpen}
        title="Export Sales Report?"
        description="This will generate and download a PDF report of the current sales transactions."
        confirmText="Export"
        cancelText="Cancel"
        variant="default"
        onConfirm={() => {
          setIsExportReportConfirmOpen(false);
          handleDownloadPdfreport(saleTransactions?.rows ?? []);
        }}
      />
    </section>
  );
}
