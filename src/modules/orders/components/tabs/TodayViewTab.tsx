import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { SelectField } from "@/my-components/form/SelectField";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import {
  type ColumnFiltersState,
  type RowSelectionState,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import {
  useGetDKVOrdersTableData,
  useBulkUpdateOrderStatus,
  useBulkUpdateOrderStatusByFilter,
} from "../../queries/orders.queries";
import { kitchenViewColumns } from "../table/kitchen-view.columns";
import type {
  DailyKitchenViewTableData,
  DKVTableFilterValueTypes,
} from "@/modules/orders/types/orders.types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { tabTriggerClass } from "@/constants/classNames";
import { CheckCircle2, ChefHat, CookingPot, FileDown } from "lucide-react";
import { aggregatedIngredientsColumns } from "@/modules/orders/components/table/aggregated-ingredient.columns";
import { Button } from "@/components/ui/button";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { TableSearchInput } from "@/my-components/input/TableSearchInput";
import { KitchenOrderDetailDialog } from "@/modules/orders/components/dialog/KitchenOrderDetailDialog";
import { orderService } from "@/modules/orders/services/orders.services";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { GeneratingOverlay } from "@/my-components/ui/generating-overlay";

export default function TodayViewTab() {
  const {
    formState: { errors },
    control,
    watch,
  } = useFormContext<DKVTableFilterValueTypes>();

  const kitchenDate = watch("kitchenDate");
  const deliveryArea = watch("deliveryArea");
  const deliveryWindow = watch("deliveryWindow");
  const customerNotes = watch("customerNotes");
  const targetStatus = watch("targetStatus");

  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [pendingUpdateScope, setPendingUpdateScope] = useState<
    "selected" | "all" | null
  >(null);
  const [selectedOrder, setSelectedOrder] =
    useState<DailyKitchenViewTableData | null>(null);
  const [isDownloadingReport, setIsDownloadingReport] = useState(false);

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Orders",
    onClose: () => {
      setIsDialogOpen(false);
      setPendingUpdateScope(null);
      setRowSelection({});
    },
  });

  const { data: getAllDeliveryArea } = useGetAllDeliveryArea();
  const {
    data: DKVData,
    isLoading: isDKVLoading,
    isError: isDKVError,
  } = useGetDKVOrdersTableData({
    kitchenDate,
    deliveryArea,
    deliveryWindow,
    customerNotes: customerNotes || undefined,
    pageIndex,
    pageSize,
  });
  const { mutate: bulkUpdateStatus } = useBulkUpdateOrderStatus();
  const { mutate: bulkUpdateStatusByFilter } =
    useBulkUpdateOrderStatusByFilter();
  const deliveryAreaOptions = mapDeliveryAreasToOptions(getAllDeliveryArea);

  const customerOrdersTable = useReactTable({
    data: DKVData?.ordersData.rows ?? [],
    columns: kitchenViewColumns,
    pageCount: DKVData
      ? Math.ceil(DKVData.ordersData.totalCount / pageSize)
      : 0,
    state: { pagination: { pageIndex, pageSize }, columnFilters, rowSelection },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    getRowId: (row) => row.id,
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === "function"
          ? updater({ pageIndex, pageSize })
          : updater;
      setPageIndex(newState.pageIndex);
      setPageSize(newState.pageSize);
    },
  });

  const aggregatedIngredientsTable = useReactTable({
    data: DKVData?.aggregatedIngredientsData.rows ?? [],
    columns: aggregatedIngredientsColumns,
    pageCount: DKVData
      ? Math.ceil(DKVData.aggregatedIngredientsData.totalCount / pageSize)
      : 0,
    state: { pagination: { pageIndex, pageSize }, columnFilters },
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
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
  });

  const selectedRows = customerOrdersTable.getSelectedRowModel().rows;
  const selectedCount = selectedRows.length;
  const totalMatchingCount = DKVData?.ordersData.totalCount ?? 0;
  const hasData = totalMatchingCount > 0;
  const dialogTargetCount =
    pendingUpdateScope === "all" ? totalMatchingCount : selectedCount;

  const handleBulkUpdateStatus = () => {
    if (!targetStatus || !pendingUpdateScope) return;

    const normalizedCustomerNotes =
      customerNotes === "with_notes" || customerNotes === "without_notes"
        ? customerNotes
        : undefined;

    if (pendingUpdateScope === "selected") {
      const orderIds = selectedRows.map((r) => r.original.id);
      if (orderIds.length === 0) return;

      bulkUpdateStatus(
        { orderIds, orderStatus: targetStatus },
        buildCallbacks("update", `${orderIds.length} order(s)`),
      );

      return;
    }

    if (!kitchenDate) return;

    bulkUpdateStatusByFilter(
      {
        kitchenDate,
        deliveryArea: deliveryArea || undefined,
        deliveryWindow: deliveryWindow || undefined,
        customerNotes: normalizedCustomerNotes,
        orderStatus: targetStatus,
      },
      buildCallbacks("update", `${totalMatchingCount} order(s)`),
    );
  };

  const handleDownloadAllergyReport = async () => {
    if (!kitchenDate) return;

    setIsDownloadingReport(true);
    try {
      const blob = await orderService.downloadAllergyReport({
        kitchenDate,
        deliveryArea: deliveryArea || undefined,
        deliveryWindow: deliveryWindow || undefined,
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `allergy-exclusion-sheet-${kitchenDate}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("Allergy report downloaded successfully.");
    } catch {
      toast.error("Failed to download allergy report.");
    } finally {
      setIsDownloadingReport(false);
    }
  };

  return (
    <div>
      <GeneratingOverlay
        isGenerating={isDownloadingReport}
        message="Generating Allergy Report..."
        description="Please wait while we compile the report."
      />
      <Dialog
        open={selectedOrder !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedOrder(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Customer Order</DialogTitle>
            <DialogDescription>
              {selectedOrder?.customerName}'s order details.
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && <KitchenOrderDetailDialog order={selectedOrder} />}
        </DialogContent>
      </Dialog>
      <CustomDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Update Order Status"
        description={`Are you sure you want to update ${dialogTargetCount} order${dialogTargetCount > 1 ? "s" : ""} to "${targetStatus === "in_kitchen" ? "In Kitchen" : "Prepared"}"?`}
        confirmText="Confirm"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleBulkUpdateStatus}
      />
      <div>{/* Put the cards in here */}</div>
      <div>{/* Put the second cards in here */}</div>
      <div className="flex flex-col gap-24 pt-12">
        <div className="flex flex-col sm:justify-between gap-16">
          {/* Left group: Delivery filters */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <SelectField
              name="deliveryArea"
              label="Delivery Area"
              control={control}
              placeholder="All areas"
              options={deliveryAreaOptions}
              error={errors.deliveryArea?.message}
              width="w-full sm:w-[175px]"
              isClearable
            />
            <SelectField
              name="deliveryWindow"
              label="Delivery Window"
              control={control}
              placeholder="All windows"
              options={[
                { value: "AM", label: "AM" },
                { value: "PM", label: "PM" },
              ]}
              error={errors.deliveryWindow?.message}
              width="w-full sm:w-[175px]"
              isClearable
            />
          </div>

          {/* Right group: Status + Update + Allergy */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <SelectField
              name="targetStatus"
              label="Target Status"
              control={control}
              placeholder="Set status…"
              options={[
                { value: "in_kitchen", label: "In Kitchen" },
                { value: "prepared", label: "Prepared" },
              ]}
              error={errors.targetStatus?.message}
              width="w-full sm:w-[175px]"
              isClearable
            />

            {/* Spacer label keeps buttons flush with the selects */}
            <div className="flex flex-col gap-1">
              <span className="text-sm invisible select-none">_</span>
              <Button
                size="sm"
                type="button"
                className="w-full sm:w-auto gap-2"
                onClick={() => {
                  setPendingUpdateScope("selected");
                  setIsDialogOpen(true);
                }}
                disabled={selectedCount === 0 || !targetStatus}
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                Update Selected
              </Button>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-sm invisible select-none">_</span>
              <Button
                size="sm"
                type="button"
                className="w-full sm:w-auto gap-2"
                onClick={() => {
                  setPendingUpdateScope("all");
                  setIsDialogOpen(true);
                }}
                disabled={!hasData || !targetStatus}
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                Update All Order
              </Button>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-sm invisible select-none">_</span>
              <Button
                size="sm"
                variant="outline"
                type="button"
                className="w-full sm:w-auto border-primary text-primary hover:bg-primary hover:text-background hover:border-primary"
                onClick={handleDownloadAllergyReport}
                disabled={!kitchenDate || isDownloadingReport || !hasData}
              >
                <FileDown className="w-3.5 h-3.5" />
                Allergy Report
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-12">
          <div className="space-y-3">
            <Tabs defaultValue="customerOrders">
              <TabsList className="flex gap-24 bg-transparent justify-between border-none shadow-none p-0 ">
                <TabsTrigger
                  key="customerOrders"
                  value="customerOrders"
                  className={tabTriggerClass}
                >
                  <CookingPot />
                  Customer Orders
                </TabsTrigger>
                <TabsTrigger
                  key="aggregatedIngredients"
                  value="aggregatedIngredients"
                  className={tabTriggerClass}
                >
                  <ChefHat />
                  Aggregated Ingredients
                </TabsTrigger>
              </TabsList>
              <TabsContent
                value="customerOrders"
                className="flex flex-col gap-24"
              >
                <div className="flex flex-col gap-3">
                  <h3 className="font-display">Today Customer Orders Table</h3>
                  <div className="flex flex-wrap gap-3 sm:gap-6 items-end">
                    <SelectField
                      name="customerNotes"
                      label="Customer Notes"
                      control={control}
                      placeholder="All Orders"
                      options={[
                        { value: "with_notes", label: "With Notes" },
                        { value: "without_notes", label: "Without Notes" },
                      ]}
                      error={errors.customerNotes?.message}
                      width="w-full sm:w-[188px]"
                      isClearable
                    />
                    <TableSearchInput
                      column={customerOrdersTable.getColumn("customerName")}
                      placeholder="Search customer name..."
                      debounce={300}
                      className="w-full sm:max-w-sm sm:w-[272px] self-end"
                    />
                  </div>
                </div>
                <DataTable
                  table={customerOrdersTable}
                  isLoading={isDKVLoading}
                  isError={isDKVError}
                  errorMessage="Failed to load customer orders."
                  noDataMessage={
                    !kitchenDate ? "Please select a date." : undefined
                  }
                  onRowClick={(row) => setSelectedOrder(row)}
                />
                <DataTablePagination table={customerOrdersTable} />
              </TabsContent>
              <TabsContent
                value="aggregatedIngredients"
                className="flex flex-col gap-24"
              >
                <div className="flex flex-col gap-12">
                  <h3 className="font-display">
                    Order Ingredient Totals Table
                  </h3>
                  <TableSearchInput
                    column={aggregatedIngredientsTable.getColumn(
                      "ingredientName",
                    )}
                    placeholder="Search ingredient name..."
                    debounce={300}
                    className="max-w-sm w-[272px] self-start"
                  />
                </div>
                <DataTable
                  table={aggregatedIngredientsTable}
                  isLoading={isDKVLoading}
                  isError={isDKVError}
                  errorMessage="Failed to load aggregated ingredients."
                  noDataMessage={
                    !kitchenDate ? "Please select a date." : undefined
                  }
                />
                <DataTablePagination
                  table={aggregatedIngredientsTable}
                  showSelected={false}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
