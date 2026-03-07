import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { formatCurrencyAmount } from "@/utils/utils";
import type { SalesTransactionTableData } from "../../types/sales.types";
import { downloadReceipt } from "../../utils/download.utils";
import { Download } from "lucide-react";

export type TransactionDetailsModalProps = {
  modalData: SalesTransactionTableData;
  onClose?: () => void;
};

const statusLabel = (status: string) => {
  switch (status) {
    case "succeeded":
      return "Paid";
    case "awaiting_payment_method":
      return "Awaiting Payment";
    case "processing":
      return "Processing";
    case "failed":
      return "Failed";
    default:
      return status;
  }
};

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
      <span className="text-sm font-medium text-right break-all max-w-[60%]">
        {value ?? "—"}
      </span>
    </div>
  );
}

export default function TransactionDetailsModal({
  modalData,
  onClose,
}: TransactionDetailsModalProps) {
  const handleDialogClose = () => {
    if (onClose) onClose();
  };

  return (
    <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Transaction Details</DialogTitle>
      </DialogHeader>

      <div className="flex flex-col gap-24">
        {/* Transaction Info */}
        <div className="flex flex-col gap-0">
          <p className="text-xs font-display text-muted-foreground uppercase tracking-wide mb-2">
            Transaction Information
          </p>
          <DetailRow label="Transaction ID" value={modalData.transactionId} />
          <DetailRow label="Invoice Number" value={modalData.invoiceNumber} />
          <DetailRow
            label="Payment Ref #"
            value={modalData.paymentReferenceNumber}
          />
          <DetailRow
            label="Payment Status"
            value={statusLabel(modalData.status)}
          />
          <DetailRow label="Payment Method" value={modalData.paymentMethod} />
          <DetailRow label="Date & Time" value={modalData.transactionDate} />
        </div>

        <Separator />

        {/* Customer Info */}
        <div className="flex flex-col gap-0">
          <p className="text-xs font-display text-muted-foreground uppercase tracking-wide mb-2">
            Customer Information
          </p>
          <DetailRow label="Customer Name" value={modalData.customerName} />
          <DetailRow label="Customer Email" value={modalData.customerEmail} />
        </div>

        <Separator />

        {/* Items */}
        <div className="flex flex-col gap-0">
          <p className="text-xs font-display text-muted-foreground uppercase tracking-wide mb-2">
            Items
          </p>
          <DetailRow
            label={modalData.mealPlanName}
            value={`₱ ${formatCurrencyAmount(modalData.amount)}`}
          />
        </div>
      </div>

      <DialogFooter className="flex flex-col-reverse gap-12 sm:flex-row sm:justify-end mt-24">
        <Button
          variant="outline"
          size="sm"
          onClick={() => downloadReceipt(modalData)}
        >
          <Download className="mr-2 h-4 w-4" />
          Download Receipt
        </Button>
        <Button
          data-testid="transaction-close-btn"
          type="submit"
          size="sm"
          onClick={handleDialogClose}
        >
          Close
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
