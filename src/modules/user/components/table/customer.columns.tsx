import { Badge } from "@/components/ui/badge";
import type { ColumnDef } from "@tanstack/react-table";
import type { SubscriptionWithUser } from "@/modules/orders/types/orders.types";
import { toISODate } from "@/utils/date.utils";
import CustomerActionDropdown from "@/modules/user/components/dropdown/CustomerActionDropdown";

interface CustomerColumnsProps {
  onCancelSubscription: (subscriptionId: string) => void;
}

export const getCustomerColumns = ({
  onCancelSubscription,
}: CustomerColumnsProps): ColumnDef<SubscriptionWithUser>[] => [
  {
    id: "customerName",
    accessorKey: "saleTransactionId",
    header: "Customer Name",
    cell: ({ row }) => {
      const sale = row.original.saleTransactionId;
      return sale !== null && typeof sale === "object" && "customerName" in sale
        ? sale.customerName || "-"
        : "-";
    },
  },
  {
    id: "email",
    accessorKey: "userId",
    header: "Customer Email",
    cell: ({ row }) => {
      const user = row.original.userId;
      if (user === null || typeof user !== "object") return "-";
      if (user.isAnonymized)
        return (
          <span className="text-muted-foreground italic">Deleted User</span>
        );
      return user.email || "-";
    },
  },
  {
    id: "subscriptionPlan",
    accessorKey: "mealPlanName",
    header: "Subscription Plan",
    cell: ({ row }) => row.original.mealPlanName || "-",
  },
  {
    id: "subscriptionStatus",
    accessorKey: "subscriptionStatus",
    header: "Subscription Status",
    cell: ({ row }) => {
      const status = row.original.subscriptionStatus;

      const variant =
        status === "active"
          ? "default"
          : status === "cancelled"
            ? "destructive"
            : "secondary";

      return <Badge variant={variant}>{status}</Badge>;
    },
  },
  {
    id: "subscriptionStartDate",
    accessorKey: "startDate",
    header: "Subscription Start",
    cell: ({ row }) => {
      const date = row.original.startDate;
      return date ? toISODate(date) : "-";
    },
  },
  {
    id: "subscriptionEndDate",
    accessorKey: "endDate",
    header: "Subscription End",
    cell: ({ row }) => {
      const date = row.original.endDate;
      return date ? toISODate(date) : "-";
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <CustomerActionDropdown
        customer={row.original}
        onCancelSubscription={onCancelSubscription}
      />
    ),
  },
];
