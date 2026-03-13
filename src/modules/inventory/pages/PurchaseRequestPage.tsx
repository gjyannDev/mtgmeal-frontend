import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/my-components/ui/data-table";
import { DataTablePagination } from "@/my-components/ui/data-table-paginated";
import {
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { ClipboardList } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthUser } from "@/modules/user/queries/user.queries";
import { purchaseRequestColumns } from "../components/table/purchase-request.columns";
import {
  useGeneratePurchaseRequest,
  usePurchaseRequests,
} from "../queries/purchase-request.queries";
import type { PurchaseRequestData } from "../purchase-request.schema";
import { Button } from "@/components/ui/button";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { GeneratingOverlay } from "@/my-components/ui/generating-overlay";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";

export default function PurchaseRequestPage() {
  const navigate = useNavigate();
  const { data: authUser } = useAuthUser();
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [isGeneratePRConfirmOpen, setIsGeneratePRConfirmOpen] = useState(false);

  const { data, isLoading, isError } = usePurchaseRequests({
    pageIndex,
    pageSize,
  });

  const generatePR = useGeneratePurchaseRequest();

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Purchase Request",
  });

  const table = useReactTable({
    data: data?.rows ?? [],
    columns: purchaseRequestColumns,
    pageCount: data ? Math.ceil(data.totalCount / pageSize) : 0,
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

  const handleRowClick = (row: PurchaseRequestData) => {
    const basePath = authUser?.role === "kitchen" ? "/kitchen" : "/admin";
    navigate(`${basePath}/inventory/purchase-requests/${row._id}`);
  };

  return (
    <div>
      <GeneratingOverlay
        isGenerating={generatePR.isPending}
        message="Generating Purchase Request..."
        description="Please wait while we prepare the purchase request."
      />
      <Helmet>
        <title>Purchase Requests | MTG Meal</title>
      </Helmet>

      <div className="flex flex-col gap-16">
        <div className="flex justify-between">
          <div></div>
          <Button
            size="sm"
            onClick={() => setIsGeneratePRConfirmOpen(true)}
            disabled={generatePR.isPending}
          >
            <ClipboardList className="mr-1 h-4 w-4" />
            {generatePR.isPending
              ? "Generating..."
              : "Generate Purchase Request"}
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-primary">
              <ClipboardList className="h-5 w-5 text-primary" />
              Purchase Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              table={table}
              isLoading={isLoading}
              isError={isError}
              errorMessage="Failed to load purchase requests."
              noDataMessage={
                data?.rows.length === 0
                  ? "No purchase requests yet."
                  : undefined
              }
              onRowClick={handleRowClick}
            />
            <div className="mt-4.5">
              <DataTablePagination table={table} showSelected={false} />
            </div>
          </CardContent>
        </Card>
      </div>

      <CustomDialog
        open={isGeneratePRConfirmOpen}
        onOpenChange={setIsGeneratePRConfirmOpen}
        title="Generate Purchase Request?"
        description="This will create a new purchase request based on current stock alerts."
        confirmText="Generate"
        cancelText="Cancel"
        variant="default"
        onConfirm={() => {
          setIsGeneratePRConfirmOpen(false);
          generatePR.mutate({}, buildCallbacks("create", "Purchase Request"));
        }}
      />
    </div>
  );
}
