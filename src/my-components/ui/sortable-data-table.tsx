import { ReactSortable } from "react-sortablejs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import type { Table as RTTable, Row } from "@tanstack/react-table";
import { flexRender } from "@tanstack/react-table";
import { GripVertical, List } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

// Type for sortable items - requires 'id' property for react-sortablejs
type SortableItem<TData> = TData & { id: string };

interface SortableDataTableProps<TData extends { _id: string }> {
  table: RTTable<TData>;
  data: TData[];
  onReorder: (newData: TData[]) => void;
  noDataMessage?: string;
  selectedRowId?: string | null;
  onRowClick?: (row: TData) => void;
  /** Show drag handle column */
  showDragHandle?: boolean;
  /** Class name for the container */
  className?: string;
}

export function SortableDataTable<TData extends { _id: string }>({
  table,
  data,
  onReorder,
  noDataMessage,
  selectedRowId,
  onRowClick,
  showDragHandle = true,
  className,
}: SortableDataTableProps<TData>) {
  // Convert data to include 'id' for react-sortablejs
  const sortableData: SortableItem<TData>[] = data.map((item) => ({
    ...item,
    id: item._id,
  }));

  const handleSetList = (newList: SortableItem<TData>[]) => {
    // Remove the 'id' property added for sortablejs and return original type
    const reorderedData: TData[] = newList.map((item) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id: _sortableId, ...rest } = item;
      return rest as unknown as TData;
    });
    onReorder(reorderedData);
  };

  const rowLookup = useMemo(() => {
    const map = new Map<string, Row<TData>>();

    table.getRowModel().rows.forEach((row) => {
      map.set(row.original._id, row);
    });

    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table.getRowModel().rows]); // Regenerate only when rows change

  // Now lookup is O(1) - instant!
  const getRowByData = (item: TData): Row<TData> | undefined => {
    return rowLookup.get(item._id);
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 overflow-hidden bg-background",
        className,
      )}
    >
      <Table>
        {/* ===== TABLE HEADER ===== */}
        <TableHeader className="bg-[#f5f5f5]">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {showDragHandle && (
                <TableHead className="w-10 px-2 py-3 text-sm font-semibold text-gray-700 text-center border-b border-gray-200">
                  <span className="sr-only">Drag</span>
                </TableHead>
              )}
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="px-4 py-3 text-sm font-semibold text-gray-700 text-left border-b border-gray-200"
                  style={{
                    width: header.column.columnDef.size
                      ? `${header.column.columnDef.size}px`
                      : undefined,
                  }}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        {/* ===== TABLE BODY with Sortable ===== */}
        {sortableData.length > 0 ? (
          <ReactSortable
            list={sortableData}
            setList={handleSetList}
            animation={200}
            handle=".drag-handle"
            tag="tbody"
          >
            {sortableData.map((item) => {
              const row = getRowByData(item);
              if (!row) return null;

              const isSelected = selectedRowId === item._id;

              return (
                <TableRow
                  key={item._id}
                  data-state={isSelected ? "selected" : undefined}
                  className={cn(
                    "transition-colors cursor-pointer",
                    isSelected
                      ? "bg-primary/5 hover:bg-primary/10"
                      : "hover:bg-gray-50",
                  )}
                  onClick={() => onRowClick?.(item)}
                >
                  {showDragHandle && (
                    <TableCell className="w-10 px-2 py-3 text-center border-b border-gray-200">
                      <button
                        className="drag-handle cursor-grab active:cursor-grabbing p-1 text-muted-foreground hover:text-foreground"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GripVertical className="h-16 w-16" />
                      </button>
                    </TableCell>
                  )}
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="px-4 py-3 text-sm text-gray-700 text-left border-b border-gray-200"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </ReactSortable>
        ) : (
          <TableBody>
            <TableRow>
              <TableCell
                colSpan={
                  table.getAllColumns().length + (showDragHandle ? 1 : 0)
                }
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
          </TableBody>
        )}
      </Table>
    </div>
  );
}
