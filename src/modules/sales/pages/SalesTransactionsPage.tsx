import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { DataTable } from "../../../my-components/ui/data-table";
import { salesColumns } from "../components/sales-table/sale-transactions.column";
import { useGetSalesTransactions } from "../hooks/sales.hooks";

export default function SalesTransactionsPage() {
  const { data: saleTransactions } = useGetSalesTransactions();

  const table = useReactTable({
    data: saleTransactions ?? [],
    columns: salesColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageIndex: 0, pageSize: 10 },
    },
  });

  return (
    <section>
      <DataTable table={table} />
      <DataTablePagination table={table} />
    </section>
  );
}
