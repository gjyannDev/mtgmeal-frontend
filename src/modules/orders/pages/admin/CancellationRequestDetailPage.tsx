import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Calendar,
  User,
  CreditCard,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  useGetCancellationRequestById,
  useProcessCancellationRequest,
} from "@/modules/orders/queries/orders.queries";
import {
  ProcessCancellationRequestSchema,
  CancellationReasonEnum,
  CancellationRequestStatusEnum,
} from "@/modules/orders/orders.schema";
import { capitalizeFirstLetter, formatCurrencyAmount } from "@/utils/utils";
import { format } from "date-fns";
import type { ProcessCancellationRequestDto } from "@/modules/orders/types/orders.types";

const reasonLabels: Record<string, string> = {
  [CancellationReasonEnum.ChangeOfPlans]: "Change of plans",
  [CancellationReasonEnum.Unsatisfied]: "Unsatisfied with service",
  [CancellationReasonEnum.TooExpensive]: "Too expensive",
  [CancellationReasonEnum.FoundBetterOption]: "Found a better option",
  [CancellationReasonEnum.PersonalReasons]: "Personal reasons",
  [CancellationReasonEnum.Other]: "Other",
};

const statusConfig: Record<
  string,
  { variant: "default" | "secondary" | "destructive"; icon: React.ReactNode }
> = {
  pending: { variant: "secondary", icon: <Clock className="h-4 w-4" /> },
  approved: { variant: "default", icon: <CheckCircle className="h-4 w-4" /> },
  rejected: { variant: "destructive", icon: <XCircle className="h-4 w-4" /> },
};

export default function CancellationRequestDetailPage() {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);

  const { data: request, isLoading } = useGetCancellationRequestById(
    requestId ?? "",
  );
  const { mutate: processRequest, isPending } = useProcessCancellationRequest();

  const form = useForm<ProcessCancellationRequestDto>({
    resolver: zodResolver(ProcessCancellationRequestSchema),
    defaultValues: {
      status: undefined,
      adminNotes: "",
    },
  });

  const handleProcess = (status: "approved" | "rejected") => {
    const adminNotes = form.getValues("adminNotes");

    processRequest(
      {
        requestId: requestId!,
        data: { status, adminNotes },
      },
      {
        onSuccess: () => {
          toast.success(
            status === "approved"
              ? "Cancellation request approved and refund initiated"
              : "Cancellation request rejected",
          );
          setShowApproveDialog(false);
          setShowRejectDialog(false);
          navigate("/admin/my-orders");
        },
        onError: (error: unknown) => {
          const errorMessage =
            (error as { response?: { data?: { message?: string } } })?.response
              ?.data?.message || "Failed to process request";
          toast.error(errorMessage);
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-24">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <Skeleton className="h-[400px]" />
          <Skeleton className="h-[400px]" />
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="flex flex-col gap-24">
        <Link
          to="/admin/my-orders"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Orders
        </Link>
        <p>Cancellation request not found.</p>
      </div>
    );
  }

  const subscription =
    typeof request.subscriptionId === "string" ? null : request.subscriptionId;
  const user = typeof request.userId === "string" ? null : request.userId;
  const processedBy =
    typeof request.processedBy === "string" ? null : request.processedBy;
  const status = statusConfig[request.status] || statusConfig.pending;

  return (
    <div className="flex flex-col gap-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link
            to="/admin/my-orders"
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="font-display text-2xl">
              Cancellation Request Details
            </h1>
            <p className="text-muted-foreground text-sm">
              Review and process subscription cancellation request
            </p>
          </div>
        </div>

        {request.status === CancellationRequestStatusEnum.Pending && (
          <div className="flex gap-4">
            <Button
              variant="destructive"
              onClick={() => setShowRejectDialog(true)}
            >
              <XCircle className="h-4 w-4 mr-2" />
              Reject
            </Button>
            <Button onClick={() => setShowApproveDialog(true)}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Approve & Refund
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Request Information Card */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-24">
              <span className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Request Information
              </span>
              <Badge
                variant={status.variant}
                className="flex items-center gap-1"
              >
                {status.icon}
                {capitalizeFirstLetter(request.status)}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Meal Plan</p>
                <p className="font-medium">
                  {subscription?.mealPlanName || "-"}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Customer Email</p>
                <p className="font-medium">{user?.email || "-"}</p>
              </div>
            </div>

            <Separator />

            <div>
              <p className="text-sm text-muted-foreground">
                Cancellation Reason
              </p>
              <p className="font-medium">
                {reasonLabels[request.reason] ||
                  capitalizeFirstLetter(request.reason)}
              </p>
            </div>

            {request.reasonDetails && (
              <div>
                <p className="text-sm text-muted-foreground">
                  Additional Details
                </p>
                <p className="text-sm bg-muted/50 p-3 rounded-lg">
                  {request.reasonDetails}
                </p>
              </div>
            )}

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Requested At</p>
                  <p className="font-medium">
                    {format(new Date(request.createdAt), "MMM dd, yyyy HH:mm")}
                  </p>
                </div>
              </div>
              {request.processedAt && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Processed At
                    </p>
                    <p className="font-medium">
                      {format(
                        new Date(request.processedAt),
                        "MMM dd, yyyy HH:mm",
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {processedBy && (
              <div>
                <p className="text-sm text-muted-foreground">Processed By</p>
                <p className="font-medium">{processedBy.email}</p>
              </div>
            )}

            {request.adminNotes && (
              <div>
                <p className="text-sm text-muted-foreground">Admin Notes</p>
                <p className="text-sm bg-muted/50 p-3 rounded-lg">
                  {request.adminNotes}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Refund Calculation Card */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Refund Calculation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Days</p>
                <p className="font-medium text-lg">{request.totalDays} days</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Days Used</p>
                <p className="font-medium text-lg">{request.daysUsed} days</p>
              </div>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Days Remaining</p>
                <p className="font-medium text-lg text-green-600">
                  {request.daysRemaining} days
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="font-medium">
                  ₱{formatCurrencyAmount(request.totalAmount)}
                </p>
              </div>
            </div>

            <Separator />

            <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Refund Amount</p>
                  <p className="font-bold text-2xl text-green-600">
                    ₱{formatCurrencyAmount(request.refundAmount)}
                  </p>
                </div>
                {request.refundId && (
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Refund ID</p>
                    <p className="text-xs font-mono">{request.refundId}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="text-sm text-muted-foreground">
              <p>
                Calculation: {request.daysRemaining} remaining days × (₱
                {formatCurrencyAmount(request.totalAmount / request.totalDays)}
                /day)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Subscription Details Card */}
        {subscription && (
          <Card className="rounded-2xl shadow-sm lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Subscription Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Start Date</p>
                  <p className="font-medium">
                    {format(new Date(subscription.startDate), "MMM dd, yyyy")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">End Date</p>
                  <p className="font-medium">
                    {format(new Date(subscription.endDate), "MMM dd, yyyy")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-medium">
                    {subscription.daysOccurences} days
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment ID</p>
                  <p className="font-mono text-xs truncate">
                    {request.paymentIntentId}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Approve Dialog */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Approve Cancellation Request
            </DialogTitle>
            <DialogDescription>
              This will cancel the subscription and initiate a refund of{" "}
              <span className="font-semibold text-green-600">
                ₱{formatCurrencyAmount(request.refundAmount)}
              </span>{" "}
              to the customer.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form className="space-y-4">
              <FormField
                control={form.control}
                name="adminNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Admin Notes (optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Add any notes about this approval..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowApproveDialog(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleProcess("approved")}
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Approve & Refund"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-destructive" />
              Reject Cancellation Request
            </DialogTitle>
            <DialogDescription>
              This will reject the cancellation request. The subscription will
              remain active and no refund will be processed.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form className="space-y-4">
              <FormField
                control={form.control}
                name="adminNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reason for Rejection *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Please provide a reason for rejecting this request..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowRejectDialog(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => handleProcess("rejected")}
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Reject Request"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
