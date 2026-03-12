import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  CreateCancellationRequestSchema,
  CancellationReasonEnum,
} from "@/modules/orders/orders.schema";
import { useCreateCancellationRequest } from "@/modules/orders/queries/orders.queries";
import type { CreateCancellationRequestDto } from "@/modules/orders/types/orders.types";
import { formatCurrencyAmount } from "@/utils/utils";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { SelectField } from "@/my-components/form/SelectField";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";

interface CancelSubscriptionDialogProps {
  subscriptionId: string;
  mealPlanName: string;
  totalDays: number;
  daysRemaining: number;
  estimatedRefund: number;
  cancellationFee: number;
  onSuccess?: () => void;
}

const reasonOptions = [
  { value: CancellationReasonEnum.ChangeOfPlans, label: "Change of plans" },
  {
    value: CancellationReasonEnum.Unsatisfied,
    label: "Unsatisfied with service",
  },
  { value: CancellationReasonEnum.TooExpensive, label: "Too expensive" },
  {
    value: CancellationReasonEnum.FoundBetterOption,
    label: "Found a better option",
  },
  { value: CancellationReasonEnum.PersonalReasons, label: "Personal reasons" },
  { value: CancellationReasonEnum.Other, label: "Other" },
];

export function CancelSubscriptionDialog({
  subscriptionId,
  mealPlanName,
  totalDays,
  daysRemaining,
  estimatedRefund,
  cancellationFee,
  onSuccess,
}: CancelSubscriptionDialogProps) {
  const [open, setOpen] = useState(false);
  const { mutate: createCancellation, isPending } =
    useCreateCancellationRequest();

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Cancellation request",
    onClose: () => setOpen(false),
  });

  const form = useForm<CreateCancellationRequestDto>({
    resolver: zodResolver(CreateCancellationRequestSchema),
    defaultValues: {
      subscriptionId,
      reason: undefined,
      reasonDetails: "",
    },
  });

  const {
    register,
    control,
    formState: { errors },
    reset,
  } = form;

  const onSubmit = (data: CreateCancellationRequestDto) => {
    if (estimatedRefund === 0) {
      toast.warning("Cancellation not allowed", {
        description:
          "Your estimated refund is ₱0.00. Cancellation is not available when there is no refundable amount.",
      });
      return;
    }

    createCancellation(
      data,
      buildCallbacks("create", mealPlanName, {
        onSuccess: [reset, onSuccess].filter(Boolean) as (() => void)[],
      }),
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm">
          <span className="hidden sm:inline">Cancel Subscription</span>
          <span className="sm:hidden">Cancel</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto scroll-area">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
            <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-destructive shrink-0" />
            Cancel Subscription
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm">
            Are you sure you want to cancel your subscription for{" "}
            <span className="font-semibold">{mealPlanName}</span>?
          </DialogDescription>
        </DialogHeader>

        {/* Refund Estimate */}
        <Card className="w-full max-w-sm my-3">
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Refund Estimate
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <span className="text-muted-foreground">Total Days:</span>
              <span className="font-medium text-right">{totalDays} days</span>

              <span className="text-muted-foreground">Days Remaining:</span>
              <span className="font-medium text-right">
                {daysRemaining} days
              </span>

              <span className="text-muted-foreground">Cancellation Fee:</span>
              <span className="font-medium text-right text-red-600">
                ₱{formatCurrencyAmount(cancellationFee)}
              </span>
            </div>

            <Separator className="my-2" />

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Estimated Refund:
              </span>
              <span className="text-base font-semibold text-green-600">
                ₱{formatCurrencyAmount(estimatedRefund)}
              </span>
            </div>

            <p className="text-[10px] text-muted-foreground pt-2 leading-tight border-t">
              * Final refund amount will be calculated based on actual days used
              at the time of approval.
            </p>
          </CardContent>
        </Card>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="">
            <div className="flex flex-col gap-2">
              <SelectField
                name="reason"
                label="Reason for cancellation *"
                control={control}
                placeholder="Select reason"
                options={reasonOptions}
                error={errors.reason?.message}
                isClearable
                fullWidth
              />

              <TextAreaField
                name="reasonDetails"
                label="Additional details (optional)"
                placeholder="Please provide any additional details..."
                description="Add more details about the cancellation"
                register={register}
                error={errors.reasonDetails?.message}
              />
            </div>
            <DialogFooter className="gap-2 flex-col sm:flex-row mt-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isPending}
                className="w-full sm:w-auto"
                size="sm2"
              >
                Keep Subscription
              </Button>
              <Button
                type="submit"
                variant="destructive"
                disabled={isPending}
                className="w-full sm:w-auto"
                size="sm2"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Request"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
