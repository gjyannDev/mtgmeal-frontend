import { Button } from "@/components/ui/button";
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
import { CustomerDetailsDialog } from "../dialog/CustomerDetailsDialog";

export type SubscriptionDropdownProps = {
  customer: SubscriptionWithUser;
  onCancelSubscription: (subscriptionId: string) => void;
};

export default function CustomerActionDropdown({
  customer,
  onCancelSubscription,
}: SubscriptionDropdownProps) {
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const isCancelled = customer.subscriptionStatus === "cancelled";

  const handleCancelSubscription = (event: Event) => {
    event.preventDefault();
    onCancelSubscription(customer._id);
    setOpenDropdown(false);
  };

  return (
    <>
      <DropdownMenu open={openDropdown} onOpenChange={setOpenDropdown}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem
            onSelect={(e) => handleCancelSubscription(e)}
            disabled={isCancelled}
          >
            Cancel Subscription
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={(event) => {
              event.preventDefault();
              setIsDetailsModalOpen(true);
              setOpenDropdown(false);
            }}
          >
            View Subscription Details
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <CustomerDetailsDialog
        open={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        customer={customer}
      />
    </>
  );
}
