import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import type { Table as RTTable } from "@tanstack/react-table";
import { flexRender } from "@tanstack/react-table";
import { List } from "lucide-react";

interface DataTableProps<TData> {
  table: RTTable<TData>;
  noDataMessage?: string;
}

export function DataTable<TData>({
  table,
  noDataMessage,
}: DataTableProps<TData>) {
  return (
    <div className="rounded-xl border border-gray-200 overflow-hidden bg-background">
      <Table>
        {/* ===== TABLE HEADER ===== */}
        <TableHeader className="bg-[#f5f5f5]">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="px-6 py-4.5 text-sm font-semibold text-gray-700 text-left border-b border-gray-200 last:border-r-0"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        {/* ===== TABLE BODY ===== */}
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="hover:bg-gray-50 transition-colors"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="px-6 py-4.5 text-sm text-gray-700 text-left border-b border-gray-200 last:border-r-0"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={table.getAllColumns().length}
                className="h-32 text-center border-b border-gray-200"
              >
                {noDataMessage ? (
                  <EmptyStateSmallPage
                    icon={<List size={40} />}
                    title="No Data Found"
                    description={noDataMessage}
                    className="border-none"
                  />
                ) : (
                  <EmptyStateSmallPage
                    icon={<List size={40} />}
                    title="No Results Found"
                    description="Try adjusting your filters or search criteria."
                    className="border-none"
                  />
                )}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
