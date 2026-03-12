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
import { SelectField } from "@/my-components/form/SelectField";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { PlusIcon, FileDown } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import ItemDetailDialog from "../components/dialog/ItemDetailDialog";
import ItemSheet from "../components/sheet/ItemSheet";
import { itemColumns } from "../components/table/item.columns";
import {
  useGetItemTableData,
  useDownloadStockStatusReport,
} from "../queries/inventory.queries";
import type { ItemTableData } from "../inventory.schema";
import { mapItemCategoryToOptions } from "@/utils/select-options.utils";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { GeneratingOverlay } from "@/my-components/ui/generating-overlay";

const STOCK_STATUS_OPTIONS = [
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
  { value: "good", label: "Good" },
];

export default function ItemLibraryPage() {
  const [open, setOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isDownloadReportConfirmOpen, setIsDownloadReportConfirmOpen] =
    useState(false);

  const downloadReport = useDownloadStockStatusReport();
  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Stock Status Report",
  });

  const handleSheetOpenChange = (isOpen: boolean) => {
    if (!isOpen) setShowCloseConfirm(true);
    else setOpen(true);
  };

  const handleConfirmClose = () => {
    setShowCloseConfirm(false);
    setOpen(false);
  };

  const handleRowClick = (row: ItemTableData) => {
    setSelectedItemId(row._id);
  };

  const filterForm = useForm({
    defaultValues: {
      itemName: "",
      itemCategory: "",
      stockStatus: "",
    },
  });

  const { watch, control } = filterForm;
  const itemName = watch("itemName");
  const itemCategory = watch("itemCategory");
  const stockStatus = watch("stockStatus");

  const {
    data: itemData,
    isLoading: isItemLoading,
    isError: isItemError,
  } = useGetItemTableData({
    pageIndex,
    pageSize,
    itemName,
    itemCategory,
    stockStatus,
  });

  const table = useReactTable({
    data: itemData?.rows ?? [],
    columns: itemColumns,
    pageCount: itemData ? Math.ceil(itemData.totalCount / pageSize) : 0,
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
    <div className="flex flex-col">
      <GeneratingOverlay
        isGenerating={downloadReport.isPending}
        message="Generating Stock Status Report..."
        description="Please wait while we compile the report."
      />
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
      <CustomDialog
        open={isDownloadReportConfirmOpen}
        onOpenChange={setIsDownloadReportConfirmOpen}
        title="Download Stock Status Report?"
        description="This will generate and download the current stock status report."
        confirmText="Download"
        cancelText="Cancel"
        variant="default"
        onConfirm={() => {
          setIsDownloadReportConfirmOpen(false);
          downloadReport.mutate(
            undefined,
            buildCallbacks("download", "Stock Status Report"),
          );
        }}
      />
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap">
          <h2 className="font-display text-accent">Total Items</h2>
          <p className="font-body text-2xl">{itemData?.totalCount}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsDownloadReportConfirmOpen(true)}
            disabled={downloadReport.isPending || !itemData?.rows?.length}
          >
            <FileDown className="mr-1 h-4 w-4" />
            {downloadReport.isPending ? "Generating..." : "Stock Status Report"}
          </Button>
          <Sheet open={open} onOpenChange={handleSheetOpenChange}>
            <SheetTrigger asChild>
              <Button
                variant="default"
                size="sm"
                disabled={!itemData?.rows?.length}
              >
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
      </div>
      <div className="flex flex-col gap-24  ">
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 items-end w-full lg:w-1/2">
          <div className="flex flex-col w-full sm:flex-1 sm:min-w-40">
            <label className="text-sm text-gray-500 invisible">Search</label>
            <Input
              placeholder="Filter item name...."
              value={itemName}
              onChange={(event) =>
                filterForm.setValue("itemName", event.target.value)
              }
            />
          </div>

          <div className="w-full sm:flex-1 sm:min-w-36">
            <SelectField
              name="itemCategory"
              label="Category"
              control={control}
              placeholder="All Categories"
              options={mapItemCategoryToOptions()}
              isClearable
              fullWidth
            />
          </div>

          <div className="w-full sm:flex-1 sm:min-w-36">
            <SelectField
              name="stockStatus"
              label="Stock Status"
              control={control}
              placeholder="All Statuses"
              options={STOCK_STATUS_OPTIONS}
              isClearable
              fullWidth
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
            onRowClick={handleRowClick}
          />
          <DataTablePagination table={table} showSelected={false} />
        </div>
      </div>

      <ItemDetailDialog
        itemId={selectedItemId}
        open={selectedItemId !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedItemId(null);
        }}
      />
    </div>
  );
}
