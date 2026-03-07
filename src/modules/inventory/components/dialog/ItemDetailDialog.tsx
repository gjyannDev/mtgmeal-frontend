import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  CATEGORY_LABELS,
  PACKAGING_LABELS,
  STOCK_STATUS_CONFIG,
} from "@/modules/inventory/constant/inventory.constant";
import { useGetItemDetailById } from "@/modules/inventory/queries/inventory.queries";
import { formatDate } from "@/utils/date.utils";

interface ItemDetailDialogProps {
  itemId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-center py-1.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-right">{value ?? "—"}</span>
    </div>
  );
}

export default function ItemDetailDialog({
  itemId,
  open,
  onOpenChange,
}: ItemDetailDialogProps) {
  const { data, isLoading } = useGetItemDetailById(itemId ?? "");

  const stockStatusConfig = data?.stockStatus
    ? STOCK_STATUS_CONFIG[data.stockStatus]
    : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Item Details</DialogTitle>
          <DialogDescription>
            Full details of the selected inventory item.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex flex-col gap-3 py-4">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-200 w-full" />
          </div>
        ) : data ? (
          <div className="flex flex-col gap-24">
            {/* Header */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-medium text-foreground">
                {data.itemName}
              </span>
              {data.sku && (
                <Badge variant="outline" className="text-xs font-mono">
                  {data.sku}
                </Badge>
              )}
              {stockStatusConfig && (
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs capitalize",
                    stockStatusConfig.className,
                  )}
                >
                  {stockStatusConfig.label}
                </Badge>
              )}
            </div>

            <Separator />

            {/* Item Info */}
            <div className="flex flex-col gap-0">
              <p className="text-xs font-display text-muted-foreground uppercase tracking-wide mb-2">
                Item Information
              </p>
              <DetailRow
                label="Category"
                value={
                  data.itemCategory
                    ? (CATEGORY_LABELS[data.itemCategory] ?? data.itemCategory)
                    : "—"
                }
              />
              <DetailRow label="Unit of Measurement" value={data.unit ?? "—"} />
              <DetailRow
                label="Packaging Type"
                value={
                  data.itemUnit
                    ? (PACKAGING_LABELS[data.itemUnit] ?? data.itemUnit)
                    : "—"
                }
              />
              <DetailRow
                label="Unit Cost"
                value={
                  data.unitCost !== undefined && data.unitCost !== null
                    ? `₱${data.unitCost.toFixed(2)}`
                    : "—"
                }
              />
            </div>

            <Separator />

            {/* Stock Info */}
            <div className="flex flex-col gap-0">
              <p className="text-xs font-display text-muted-foreground uppercase tracking-wide mb-2">
                Stock Management
              </p>
              <DetailRow label="Qty on Hand" value={data.currentStock} />
              <DetailRow
                label="Reorder Level"
                value={data.reorderLevel ?? "—"}
              />
              <DetailRow
                label="Expiration Date"
                value={
                  data.expirationDate ? formatDate(data.expirationDate) : "—"
                }
              />
            </div>

            {data.itemNotes && (
              <>
                <Separator />
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-display text-muted-foreground uppercase tracking-wide">
                    Notes
                  </p>
                  <p className="text-sm">{data.itemNotes}</p>
                </div>
              </>
            )}

            <Separator />

            {/* Timestamps */}
            <div className="flex flex-col gap-0">
              <DetailRow
                label="Created"
                value={data.createdAt ? formatDate(data.createdAt) : "—"}
              />
              <DetailRow
                label="Last Updated"
                value={data.updatedAt ? formatDate(data.updatedAt) : "—"}
              />
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
