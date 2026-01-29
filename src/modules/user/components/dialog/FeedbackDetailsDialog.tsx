import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CustomerFeedback } from "../../types/customer-feedback.types";
import { FeedbackStatus } from "../../types/customer-feedback.types";
import { toISODate } from "@/utils/date.utils";
import { useState } from "react";

interface FeedbackDetailsDialogProps {
  feedback: CustomerFeedback | null;
  open: boolean;
  onClose: () => void;
  onUpdateStatus: (id: string, status: FeedbackStatus) => void;
  isUpdating?: boolean;
}

export function FeedbackDetailsDialog({
  feedback,
  open,
  onClose,
  onUpdateStatus,
  isUpdating,
}: FeedbackDetailsDialogProps) {
  const [selectedStatus, setSelectedStatus] = useState<FeedbackStatus | null>(
    null,
  );

  if (!feedback) return null;

  const handleUpdateStatus = () => {
    if (selectedStatus && feedback) {
      onUpdateStatus(feedback._id, selectedStatus);
      setSelectedStatus(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Feedback Details</DialogTitle>
          <DialogDescription>
            View complete feedback information
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">
              Customer Name:
            </span>
            <span className="col-span-3">{feedback.customerName}</span>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">
              Email:
            </span>
            <span className="col-span-3">{feedback.email}</span>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">
              Category:
            </span>
            <span className="col-span-3">
              <Badge variant="outline" className="capitalize">
                {feedback.category}
              </Badge>
            </span>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">
              Submitted:
            </span>
            <span className="col-span-3">{toISODate(feedback.createdAt)}</span>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">
              Status:
            </span>
            <span className="col-span-3">
              <Badge
                variant={
                  feedback.status === "new"
                    ? "default"
                    : feedback.status === "read"
                      ? "secondary"
                      : "outline"
                }
                className="capitalize"
              >
                {feedback.status}
              </Badge>
            </span>
          </div>

          <div className="grid gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              Message:
            </span>
            <div className="rounded-md border p-3 bg-muted/50">
              <p className="text-sm whitespace-pre-wrap">{feedback.message}</p>
            </div>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">
              Update Status:
            </span>
            <div className="col-span-3 flex gap-2">
              <Select
                value={selectedStatus || undefined}
                onValueChange={(value) =>
                  setSelectedStatus(value as FeedbackStatus)
                }
              >
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={FeedbackStatus.New}>New</SelectItem>
                  <SelectItem value={FeedbackStatus.Read}>Read</SelectItem>
                  <SelectItem value={FeedbackStatus.Resolved}>
                    Resolved
                  </SelectItem>
                </SelectContent>
              </Select>
              <Button
                size="sm"
                onClick={handleUpdateStatus}
                disabled={!selectedStatus || isUpdating}
              >
                {isUpdating ? "Updating..." : "Update"}
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
