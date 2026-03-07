import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { useState } from "react";
import type { SalesTransactionTableData } from "../types/sales.types";
import TransactionDetailsModal from "./modals/TransactionDetailsModal";
import { downloadReceipt } from "../utils/download.utils";

export type SalesTransDropDownProps = {
  payment: SalesTransactionTableData;
};

export default function SalesTransActionDropdown({
  payment,
}: SalesTransDropDownProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <DropdownMenuItem
              onSelect={(event) => {
                event.preventDefault(); // prevent dropdown from closing
              }}
            >
              View Transaction Details
            </DropdownMenuItem>
          </DialogTrigger>
          <TransactionDetailsModal
            modalData={payment}
            onClose={() => setIsModalOpen(false)}
          />
        </Dialog>
        <DropdownMenuItem onClick={() => downloadReceipt(payment)}>
          Download Receipt
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
