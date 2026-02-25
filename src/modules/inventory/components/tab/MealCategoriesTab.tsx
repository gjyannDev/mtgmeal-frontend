import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import MealCategorySheet from "@/modules/inventory/components/sheet/MealCategorySheet";
import { mealCategoryColumns } from "@/modules/inventory/components/table/meal-category.columns";
import { useGetTableMealCategoryData } from "@/modules/inventory/queries/inventory.queries";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { PlusIcon } from "lucide-react";
import { useState } from "react";

export default function MealCategoriesTab() {
  const [open, setOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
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
    data: mealCategoryData,
    isLoading: isCategoryLoading,
    isError: isCategoryError,
  } = useGetTableMealCategoryData({
    pageIndex,
    pageSize,
  });

  const table = useReactTable({
    data: mealCategoryData?.rows ?? [],
    columns: mealCategoryColumns,
    pageCount: mealCategoryData
      ? Math.ceil(mealCategoryData.totalCount / pageSize)
      : 0,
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
          <h2 className="font-display text-accent">Total Meal Category</h2>
          <p className="font-body text-2xl">{mealCategoryData?.totalCount}</p>
        </div>
        <Sheet open={open} onOpenChange={handleSheetOpenChange}>
          <SheetTrigger asChild>
            <Button data-testid="new-category-btn" variant="default" size="sm">
              <PlusIcon />
              New Category
            </Button>
          </SheetTrigger>
          <SheetContent className="p-0 flex flex-col">
            <div className="p-4.5 border-b sticky top-0 bg-background z-10">
              <SheetHeader className="flex flex-col gap-0">
                <SheetTitle className="text-lg font-display">
                  Create Meal Category
                </SheetTitle>
                <SheetDescription className="text-sm text-black-secondary font-body">
                  Create a new meal category by providing the details.
                </SheetDescription>
              </SheetHeader>
            </div>

            <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
              <div className="ml-1.5">
                <MealCategorySheet
                  mode="create"
                  onClose={() => setOpen(false)}
                />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      <div className="space-y-3">
        <DataTable
          table={table}
          isLoading={isCategoryLoading}
          isError={isCategoryError}
          errorMessage="Failed to load meal categories."
          noDataMessage={
            mealCategoryData?.rows.length === 0
              ? "No Meal Category found."
              : undefined
          }
        />
        <DataTablePagination table={table} showSelected={false} />
      </div>
    </div>
  );
}
