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
    <div className="overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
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
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={table.getAllColumns().length}
                className="h-24 text-center"
              >
                {noDataMessage ? (
                  <EmptyStateSmallPage
                    icon={<List size={40} />}
                    title="No Orders Found"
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
