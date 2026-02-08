import { Badge } from "@/components/ui/badge";
import type { ColumnDef } from "@tanstack/react-table";
import type { CustomerFeedback } from "../../types/customer-feedback.types";
import { toISODate } from "@/utils/date.utils";

interface FeedbackColumnsProps {
  onViewDetails: (feedback: CustomerFeedback) => void;
}

export const getFeedbackColumns = ({
  onViewDetails,
}: FeedbackColumnsProps): ColumnDef<CustomerFeedback>[] => [
  {
    id: "customerName",
    accessorKey: "customerName",
    header: "Customer Name",
  },
  {
    id: "email",
    accessorKey: "email",
    header: "Email",
  },
  {
    id: "category",
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => {
      const category = row.original.category;
      return (
        <Badge variant="outline" className="capitalize">
          {category}
        </Badge>
      );
    },
  },
  {
    id: "message",
    accessorKey: "message",
    header: "Message Preview",
    cell: ({ row }) => {
      const message = row.original.message;
      const preview =
        message.length > 50 ? `${message.slice(0, 50)}...` : message;
      return (
        <span
          className="cursor-pointer text-blue-600 hover:underline"
          onClick={() => onViewDetails(row.original)}
        >
          {preview}
        </span>
      );
    },
  },
  {
    id: "createdAt",
    accessorKey: "createdAt",
    header: "Submitted Date",
    cell: ({ row }) => toISODate(row.original.createdAt),
  },
  {
    id: "status",
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;
      const variant =
        status === "new"
          ? "default"
          : status === "read"
            ? "secondary"
            : "outline";

      return (
        <Badge variant={variant} className="capitalize">
          {status}
        </Badge>
      );
    },
  },
];
