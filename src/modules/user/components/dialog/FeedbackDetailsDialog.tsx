import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User, Mail, Tag, Calendar, CheckCircle2 } from "lucide-react";
import type { CustomerFeedback } from "../../types/customer-feedback.types";
import { FeedbackStatus } from "../../types/customer-feedback.types";
import { toISODate } from "@/utils/date.utils";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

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

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "new":
        return "default";
      case "read":
        return "secondary";
      case "resolved":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="sticky top-0 z-10 bg-background border-b p-16 border-none">
          <DialogTitle>Feedback Details</DialogTitle>
          <DialogDescription>
            View complete feedback information
          </DialogDescription>
        </DialogHeader>
        <div className="overflow-y-auto flex-1 px-6 py-4 scroll-area">
          <Card className="rounded-lg shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col gap-6">
                {/* Customer Information */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg font-semibold mb-2">
                    Customer Information
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <User className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">Name</p>
                        <p className="font-medium text-sm">
                          {feedback.customerName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium text-sm wrap-break-word">
                          {feedback.email}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Feedback Details */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg font-semibold mb-2">
                    Feedback Details
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <Tag className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Category
                        </p>
                        <Badge variant="outline" className="capitalize mt-1">
                          {feedback.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Submitted
                        </p>
                        <p className="font-medium text-sm">
                          {toISODate(feedback.createdAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="shrink-0">
                        <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <Badge
                          variant={getStatusVariant(feedback.status)}
                          className="capitalize mt-1"
                        >
                          {feedback.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Message */}
                <div className="space-y-2">
                  <Label className="font-semibold text-muted-foreground">
                    Message
                  </Label>

                  <Textarea
                    value={feedback.message}
                    readOnly
                    className="resize-none text-sm h-72 bg-muted-foreground/15"
                  />
                </div>

                <Separator />

                {/* Update Status */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-lg font-semibold">Update Status</h3>
                  <div className="flex gap-2">
                    <Select
                      value={selectedStatus || undefined}
                      onValueChange={(value) =>
                        setSelectedStatus(value as FeedbackStatus)
                      }
                    >
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={FeedbackStatus.New}>New</SelectItem>
                        <SelectItem value={FeedbackStatus.Read}>
                          Read
                        </SelectItem>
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
            </CardContent>
          </Card>
          <div className="flex justify-between py-24">
            <div></div>
            <Button size="sm2" className="flex self-end" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
