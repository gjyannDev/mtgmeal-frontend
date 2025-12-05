import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  type ColumnFiltersState,
  type SortingState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { DownloadIcon } from "lucide-react";
import { useState } from "react";
import { DataTable } from "../../../my-components/ui/data-table";
import { salesColumns } from "../components/sales-table/sale-transactions.column";
import { useGetSalesTransactions } from "../hooks/sales.hooks";

export default function SalesTransactionsPage() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const { data: saleTransactions } = useGetSalesTransactions();

  const table = useReactTable({
    data: saleTransactions ?? [],
    columns: salesColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageIndex: 0, pageSize: 10 },
    },
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
  });

  console.log(saleTransactions)

  return (
    <section className="flex flex-col gap-24">
      <div className="flex justify-between">
        <div className="flex items-center py-4">
          <Input
            placeholder="Filter emails..."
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
        <Button data-testid="export-cv-transactions" size="sm2" type="button">
          <DownloadIcon />
          Export CSV
        </Button>
      </div>
      <div>
        <DataTable table={table} />
        <DataTablePagination table={table} />
      </div>
    </section>
  );
}
