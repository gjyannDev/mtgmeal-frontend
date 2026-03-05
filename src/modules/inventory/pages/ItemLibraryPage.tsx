import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import ItemSheet from "../components/sheet/ItemSheet";
import { itemColumns } from "../components/table/item.columns";
import { useGetItemTableData } from "../queries/inventory.queries";

export default function ItemLibraryPage() {
  const [open, setOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const handleSheetOpenChange = (isOpen: boolean) => {
    if (!isOpen) setShowCloseConfirm(true);
    else setOpen(true);
  };

  const handleConfirmClose = () => {
    setShowCloseConfirm(false);
    setOpen(false);
  };

  const {
    data: itemData,
    isLoading: isItemLoading,
    isError: isItemError,
  } = useGetItemTableData({ pageIndex, pageSize });

  const table = useReactTable({
    data: itemData?.rows ?? [],
    columns: itemColumns,
    pageCount: itemData ? Math.ceil(itemData.totalCount / pageSize) : 0,
    state: { columnFilters, pagination: { pageIndex, pageSize } },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: setColumnFilters,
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
    <div className="flex flex-col">
      <Helmet>
        <title>Item Library | MTG Meal</title>
      </Helmet>
      <CustomDialog
        open={showCloseConfirm}
        onOpenChange={setShowCloseConfirm}
        title="Discard changes?"
        description="You have unsaved changes. Closing now will discard all progress. Are you sure?"
        confirmText="Discard"
        cancelText="Keep Editing"
        variant="error"
        onConfirm={handleConfirmClose}
      />
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap">
          <h2 className="font-display text-accent">Total Items</h2>
          <p className="font-body text-2xl">{itemData?.totalCount}</p>
        </div>
        <Sheet open={open} onOpenChange={handleSheetOpenChange}>
          <SheetTrigger asChild>
            <Button variant="default" size="sm">
              <PlusIcon />
              New Item
            </Button>
          </SheetTrigger>

          <SheetContent className="p-0 flex flex-col">
            <div className="p-4.5 border-b sticky top-0 bg-background z-10">
              <SheetHeader className="flex flex-col gap-0">
                <SheetTitle className="text-lg font-display">
                  Create Item
                </SheetTitle>
                <SheetDescription className="text-sm text-black-secondary font-body">
                  Create a new item by providing the details.
                </SheetDescription>
              </SheetHeader>
            </div>

            <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
              <div className="ml-1.5">
                <ItemSheet mode="create" onClose={() => setOpen(false)} />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      <div className="flex flex-col gap-24">
        <div>
          <div className="flex flex-col justify-self-start w-224">
            <label className="text-sm text-gray-500 invisible">Search</label>
            <Input
              placeholder="Filter item name...."
              value={
                (table.getColumn("itemName")?.getFilterValue() as string) ?? ""
              }
              onChange={(event) =>
                table.getColumn("itemName")?.setFilterValue(event.target.value)
              }
              className="max-w-sm"
            />
          </div>
        </div>
        <div className="space-y-3">
          <DataTable
            table={table}
            isLoading={isItemLoading}
            isError={isItemError}
            errorMessage="Failed to load items."
            noDataMessage={
              itemData?.rows.length === 0 ? "No items found." : undefined
            }
          />
          <DataTablePagination table={table} showSelected={false} />
        </div>
      </div>
    </div>
  );
}
