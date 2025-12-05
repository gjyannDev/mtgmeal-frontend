import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { formatCurrencyAmount } from "@/utils/utils";
import type { SalesTransactionTableData } from "../../types/sales.types";

export type TransactionDetailsModalProps = {
  modalData: SalesTransactionTableData;
  onClose?: () => void;
};

export default function TransactionDetailsModal({
  modalData,
  onClose,
}: TransactionDetailsModalProps) {
  const handleDialogClose = () => {
    if (onClose) onClose();
  };

  return (
    <DialogContent className="sm:max-w-[424px] pt-16">
      <DialogHeader>
        <DialogTitle>Transaction Details</DialogTitle>
      </DialogHeader>
      <section className="py-24">
        <div className="flex flex-col gap-24 mb-20">
          <div className="flex justify-between">
            <div>
              <h3 className="font-dispaly text-card-foreground">
                Customer Name
              </h3>
              <p>{modalData.customerName}</p>
            </div>
            <div>
              <h3 className="font-dispaly text-card-foreground">
                Payment Method
              </h3>
              <p>{modalData.paymentMethod}</p>
            </div>
          </div>
          <div className="flex justify-between">
            <div>
              <h3 className="font-dispaly text-card-foreground">
                Customer Email
              </h3>
              <p>{modalData.customerEmail}</p>
            </div>
            <div>
              <h3 className="font-dispaly text-card-foreground">
                Transaction Date
              </h3>
              <p>
                {modalData.dateCreated instanceof Date
                  ? modalData.dateCreated.toLocaleDateString()
                  : modalData.dateCreated}
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-4 mt-20">
          <h3 className="font-bold text-black">Items</h3>
          <Item variant="outline">
            <ItemContent className="px-12 py-16">
              <div className="flex flex-row justify-between">
                <ItemTitle>{modalData.mealPlanName}</ItemTitle>
                <ItemActions>{`₱ ${formatCurrencyAmount(
                  modalData.amount
                )}`}</ItemActions>
              </div>
            </ItemContent>
          </Item>
        </div>
      </section>
      <DialogFooter>
        <Button
          data-testid="transaction-close-btn"
          type="submit"
          size="sm2"
          onClick={handleDialogClose}
        >
          Close
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}
