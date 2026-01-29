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
import type { SubscriptionWithUser } from "@/modules/orders/types/orders.types";
import { MoreHorizontal } from "lucide-react";
import { useState } from "react";

export type SubscriptionDropdownProps = {
  customer: SubscriptionWithUser;
  onCancelSubscription: (subscriptionId: string) => void;
};

export default function CustomerActionDropdown({
  customer,
  onCancelSubscription,
}: SubscriptionDropdownProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const isCancelled = customer.subscriptionStatus === "cancelled";

  const handleCancelSubscription = (event: Event) => {
    event.preventDefault();
    onCancelSubscription(customer._id);
    setOpenDropdown(false);
  };

  return (
    <DropdownMenu open={openDropdown} onOpenChange={setOpenDropdown}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <DropdownMenuItem
              onSelect={(e) => handleCancelSubscription(e)}
              disabled={isCancelled}
            >
              Cancel Subscription
            </DropdownMenuItem>
          </DialogTrigger>
        </Dialog>
        <DropdownMenuSeparator />
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <DropdownMenuItem
              onSelect={(event) => {
                event.preventDefault();
              }}
            >
              View Subscription Details
            </DropdownMenuItem>
          </DialogTrigger>
          {/* <TransactionDetailsModal
            modalData={payment}
            onClose={() => setIsModalOpen(false)}
          /> */}
        </Dialog>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
