import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { PurchaseRequestStatusEnum } from "@/modules/inventory/purchase-request.schema";
import {
  usePurchaseRequestById,
  useUpdatePurchaseRequestStatus,
  useUpdateDraftItems,
} from "@/modules/inventory/queries/purchase-request.queries";
import { useAuthUser } from "@/modules/user/queries/user.queries";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { cn } from "@/lib/utils";
import { pdf } from "@react-pdf/renderer";
import { ArrowLeft, Download, Pencil, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PurchaseRequestPDF from "../components/pdf/PurchaseRequestPDF";
import { formatPeso } from "@/utils/utils";
import { GeneratingOverlay } from "@/my-components/ui/generating-overlay";

const PRIORITY_BADGE_STYLE: Record<string, string> = {
  critical: "bg-red-100 text-red-700 border-red-200",
  high: "bg-orange-100 text-orange-700 border-orange-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low: "bg-blue-100 text-blue-700 border-blue-200",
  good: "bg-green-100 text-green-700 border-green-200",
};

const STATUS_BADGE_STYLE: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700 border-gray-200",
  approved: "bg-green-100 text-green-700 border-green-200",
  ordered: "bg-blue-100 text-blue-700 border-blue-200",
  received: "bg-emerald-100 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

export default function PurchaseRequestDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: authUser } = useAuthUser();
  const [isEditing, setIsEditing] = useState(false);
  const [editedQtys, setEditedQtys] = useState<Record<string, string>>({});
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const { data, isLoading, isError } = usePurchaseRequestById(id ?? "");

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Purchase Request",
  });

  const { buildCallbacks: buildEditCallbacks } = useMutationCallbacks({
    entityName: "Purchase Request",
    onClose: () => setIsEditing(false),
  });

  const updateStatusMutation = useUpdatePurchaseRequestStatus();
  const updateItemsMutation = useUpdateDraftItems();

  useEffect(() => {
    setIsEditing(false);
    setEditedQtys({});
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-16 my-16">
        <Skeleton className="h-16 w-48" />
        <Skeleton className="h-[372px] w-full" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex flex-col gap-16 my-12">
        <Button
          variant="ghost"
          size="sm"
          className="w-fit"
          onClick={() => {
            const basePath =
              authUser?.role === "kitchen" ? "/kitchen" : "/admin";
            navigate(`${basePath}/inventory/purchase-requests`);
          }}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Purchase Requests
        </Button>
        <p className="text-muted-foreground">Purchase request not found.</p>
      </div>
    );
  }

  const isDraft = data.status === PurchaseRequestStatusEnum.Draft;

  const handleStartEdit = () => {
    const initial: Record<string, string> = {};
    data.items.forEach((item) => {
      initial[item.itemId] = String(item.orderQty);
    });
    setEditedQtys(initial);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedQtys({});
  };

  const handleSaveEdit = () => {
    const items = Object.entries(editedQtys).map(([itemId, qty]) => ({
      itemId,
      orderQty: Number(qty) || 0,
    }));
    updateItemsMutation.mutate(
      { id: data._id, data: { items } },
      buildEditCallbacks("update", data.referenceNumber),
    );
  };

  const getEditedTotalCost = (itemId: string, unitCost: number | null) => {
    const qty = Number(editedQtys[itemId]);
    if (editedQtys[itemId] == null || unitCost == null) return null;
    return unitCost * qty;
  };

  const getEditedTotalEstimated = () => {
    return data.items.reduce((sum, item) => {
      const cost = getEditedTotalCost(item.itemId, item.unitCost);
      return cost != null ? sum + cost : sum;
    }, 0);
  };

  const getEditedTotalQty = () => {
    return data.items.reduce(
      (sum, item) =>
        sum +
        (editedQtys[item.itemId] != null
          ? Number(editedQtys[item.itemId])
          : item.orderQty),
      0,
    );
  };

  const handleStatusUpdate = (
    newStatus: (typeof PurchaseRequestStatusEnum)[keyof typeof PurchaseRequestStatusEnum],
  ) => {
    updateStatusMutation.mutate(
      { id: data._id, status: newStatus },
      buildCallbacks("update", data.referenceNumber),
    );
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      const blob = await pdf(<PurchaseRequestPDF data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${data.referenceNumber}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div>
      <GeneratingOverlay
        isGenerating={isGeneratingPdf}
        message="Generating PDF..."
        description="Please wait while we prepare your document."
      />
      <Helmet>
        <title>{data.referenceNumber} | Purchase Request | MTG Meal</title>
      </Helmet>

      {/* Back button */}
      <div className="flex flex-col gap-16 my-12">
        <div>
          <Button
            variant="ghost"
            size="sm"
            className="bg-none"
            onClick={() => {
              const basePath =
                authUser?.role === "kitchen" ? "/kitchen" : "/admin";
              navigate(`${basePath}/inventory/purchase-requests`);
            }}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Purchase Requests
          </Button>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <CardTitle className="text-lg font-semibold">
                {data.referenceNumber}
              </CardTitle>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs capitalize",
                  STATUS_BADGE_STYLE[data.status] ?? "",
                )}
              >
                {data.status}
              </Badge>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadPdf}
                disabled={isGeneratingPdf}
              >
                <Download className="mr-2 h-4 w-4" />
                {isGeneratingPdf ? "Generating..." : "Download PDF"}
              </Button>
              {isDraft && !isEditing && (
                <Button variant="outline" size="sm" onClick={handleStartEdit}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Quantities
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent>
            {/* Meta info */}
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground">
              <span>
                Date:{" "}
                {new Date(data.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              {data.generatedByProfile && (
                <span>Generated by: {data.generatedByProfile.fullName}</span>
              )}
              {data.approvedByProfile && (
                <span>Approved by: {data.approvedByProfile.fullName}</span>
              )}
              {data.totalEstimatedCost != null && !isEditing && (
                <span>
                  Total Estimated Cost: {formatPeso(data.totalEstimatedCost)}
                </span>
              )}
            </div>

            {data.notes && (
              <p className="mt-3 text-sm text-muted-foreground">
                Notes: {data.notes}
              </p>
            )}

            <Separator className="my-6" />

            {/* Items table */}
            <div className="rounded-xl border border-gray-200 overflow-hidden bg-background">
              <Table>
                <TableHeader className="bg-background-rev">
                  <TableRow>
                    <TableHead className="w-12 px-6 py-4.5 text-sm font-semibold text-gray-700 text-left border-b border-gray-200">
                      #
                    </TableHead>
                    <TableHead className="px-6 py-4.5 text-sm font-semibold text-gray-700 text-left border-b border-gray-200">
                      Item
                    </TableHead>
                    <TableHead className="px-6 py-4.5 text-sm font-semibold text-gray-700 text-left border-b border-gray-200">
                      Priority
                    </TableHead>
                    <TableHead className="px-6 py-4.5 text-sm font-semibold text-gray-700 text-right border-b border-gray-200">
                      Current Stock
                    </TableHead>
                    <TableHead className="px-6 py-4.5 text-sm font-semibold text-gray-700 text-center border-b border-gray-200 min-w-116">
                      Order Qty
                    </TableHead>
                    <TableHead className="px-6 py-4.5 text-sm font-semibold text-gray-700 text-left border-b border-gray-200">
                      Unit
                    </TableHead>
                    <TableHead className="px-6 py-4.5 text-sm font-semibold text-gray-700 text-right border-b border-gray-200">
                      Unit Cost
                    </TableHead>
                    <TableHead className="px-6 py-4.5 text-sm font-semibold text-gray-700 text-right border-b border-gray-200">
                      Total Cost
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.items.map((item, index) => (
                    <TableRow
                      key={item.itemId}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-left border-b border-gray-200 tabular-nums">
                        {index + 1}
                      </TableCell>
                      <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-left border-b border-gray-200 font-medium">
                        {item.itemName}
                      </TableCell>
                      <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-left border-b border-gray-200">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs capitalize",
                            PRIORITY_BADGE_STYLE[item.priority] ?? "",
                          )}
                        >
                          {item.priority}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-right border-b border-gray-200 tabular-nums">
                        {item.currentStock}
                      </TableCell>
                      <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-center border-b border-gray-200 tabular-nums font-medium">
                        {isEditing ? (
                          <Input
                            type="number"
                            min={0}
                            className="h-10 w-full text-center text-base font-medium text-gray-900 bg-white"
                            value={editedQtys[item.itemId] ?? item.orderQty}
                            onChange={(e) =>
                              setEditedQtys((prev) => ({
                                ...prev,
                                [item.itemId]: e.target.value,
                              }))
                            }
                          />
                        ) : (
                          item.orderQty
                        )}
                      </TableCell>
                      <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-left border-b border-gray-200">
                        {item.unit}
                      </TableCell>
                      <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-right border-b border-gray-200 tabular-nums">
                        {item.unitCost != null
                          ? formatPeso(item.unitCost)
                          : "—"}
                      </TableCell>
                      <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-right border-b border-gray-200 tabular-nums">
                        {isEditing
                          ? (() => {
                              const cost = getEditedTotalCost(
                                item.itemId,
                                item.unitCost,
                              );
                              return cost != null ? formatPeso(cost) : "—";
                            })()
                          : item.totalCost != null
                            ? formatPeso(item.totalCost)
                            : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                  {/* Totals row */}
                  <TableRow className="bg-accent-foreground font-medium hover:bg-muted/10">
                    <TableCell
                      colSpan={4}
                      className="px-6 py-4.5 text-sm text-gray-700 text-left border-b border-gray-200"
                    >
                      Total
                    </TableCell>
                    <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-right border-b border-gray-200 tabular-nums">
                      {isEditing
                        ? getEditedTotalQty()
                        : data.items.reduce((sum, i) => sum + i.orderQty, 0)}
                    </TableCell>
                    <TableCell
                      colSpan={2}
                      className="px-6 py-4.5 border-b border-gray-200"
                    />
                    <TableCell className="px-6 py-4.5 text-sm text-gray-700 text-right border-b border-gray-100 tabular-nums">
                      {isEditing
                        ? formatPeso(getEditedTotalEstimated())
                        : data.totalEstimatedCost != null
                          ? formatPeso(data.totalEstimatedCost)
                          : "—"}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            {/* Bottom action bar */}
            <div className="mt-6 flex items-center justify-end gap-2">
              {isEditing ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCancelEdit}
                    disabled={updateItemsMutation.isPending}
                  >
                    <X className="mr-2 h-4 w-4" />
                    Discard
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSaveEdit}
                    disabled={updateItemsMutation.isPending}
                  >
                    {updateItemsMutation.isPending
                      ? "Saving..."
                      : "Save Changes"}
                  </Button>
                </>
              ) : (
                <>
                  {isDraft && (
                    <>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() =>
                          handleStatusUpdate(
                            PurchaseRequestStatusEnum.Cancelled,
                          )
                        }
                        disabled={updateStatusMutation.isPending}
                      >
                        Cancel Request
                      </Button>
                      <Button
                        size="sm"
                        onClick={() =>
                          handleStatusUpdate(PurchaseRequestStatusEnum.Approved)
                        }
                        disabled={updateStatusMutation.isPending}
                      >
                        Approve
                      </Button>
                    </>
                  )}
                  {data.status === PurchaseRequestStatusEnum.Approved && (
                    <Button
                      size="sm"
                      onClick={() =>
                        handleStatusUpdate(PurchaseRequestStatusEnum.Ordered)
                      }
                      disabled={updateStatusMutation.isPending}
                    >
                      Mark as Ordered
                    </Button>
                  )}
                  {data.status === PurchaseRequestStatusEnum.Ordered && (
                    <Button
                      size="sm"
                      onClick={() =>
                        handleStatusUpdate(PurchaseRequestStatusEnum.Received)
                      }
                      disabled={updateStatusMutation.isPending}
                    >
                      Mark as Received
                    </Button>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
