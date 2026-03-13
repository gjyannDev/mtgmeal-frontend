import { useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle, Clock, Loader2, ShieldAlert } from "lucide-react";
import {
  useDeleteAccount,
  useDeleteAccountPreCheck,
} from "@/modules/auth/hooks/auth.hooks";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import { useSubscriptionStore } from "@/modules/orders/stores/orders.store";
import { useQueryClient } from "@tanstack/react-query";
import { navigate } from "@/lib/navigation";
import { toast } from "sonner";

export function DeleteAccountDialog() {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");

  const { mutate: deleteAccount, isPending } = useDeleteAccount();
  const { data: preCheck, isLoading: isCheckLoading } =
    useDeleteAccountPreCheck(open);
  const { clearUser } = useAuthUserStore();
  const { clearSelection } = useCheckoutSelectionStore();
  const { clearSubscription } = useSubscriptionStore();
  const queryClient = useQueryClient();

  const canConfirm =
    preCheck?.canDelete === true && !!password.trim() && !isPending;

  const handleDelete = () => {
    if (!canConfirm) return;

    deleteAccount(password, {
      onSuccess: () => {
        clearUser();
        clearSelection();
        clearSubscription();
        queryClient.clear();
        toast.success("Your account has been deleted.");
        navigate("/signin");
      },
      onError: (error) => {
        toast.error(error.message || "Failed to delete account.");
      },
    });
  };

  const handleOpenChange = (value: boolean) => {
    setOpen(value);
    if (!value) {
      setPassword("");
      queryClient.removeQueries({ queryKey: ["delete-account-precheck"] });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm">
          Delete Account
        </Button>
      </DialogTrigger>
      <DialogContent className="flex w-[calc(100vw-2rem)] max-w-md max-h-[90vh] flex-col p-0">
        <DialogHeader className="px-4 pt-4 sm:px-6 sm:pt-6">
          <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
            <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-destructive shrink-0" />
            Delete Account
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm">
            This action is <span className="font-semibold">permanent</span> and
            cannot be undone. Your account will be deactivated, all active
            subscriptions will be cancelled, and you will be logged out
            immediately.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-4 py-2 sm:px-6">
          <div className="space-y-3">
            {/* Loading pre-check */}
            {isCheckLoading && (
              <div className="flex items-center justify-center gap-2 rounded-md p-3 text-xs text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking account status...
              </div>
            )}

            {/* Hard block: active orders in kitchen/delivery */}
            {!isCheckLoading && preCheck?.blockedByActiveOrders && (
              <div className="rounded-md bg-red-50 p-3 text-xs text-red-800 dark:bg-red-950 dark:text-red-200">
                <div className="flex items-start gap-2">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-0.5">
                      Active orders in progress
                    </p>
                    <p>
                      You have{" "}
                      <span className="font-semibold">
                        {preCheck.blockingOrderCount}{" "}
                        {preCheck.blockingOrderCount === 1 ? "order" : "orders"}
                      </span>{" "}
                      currently being prepared or out for delivery. Account
                      deletion is blocked until all in-progress orders are
                      completed or cancelled.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Hard block: business hours (8am–8pm PHT) */}
            {!isCheckLoading && preCheck?.blockedByBusinessHours && (
              <div className="rounded-md bg-yellow-50 p-3 text-xs text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200">
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-0.5">
                      Unavailable during business hours
                    </p>
                    <p>
                      Account deletion is only available{" "}
                      <span className="font-semibold">
                        outside business hours
                      </span>{" "}
                      (8:00 PM – 8:00 AM PHT). Please try again after 8:00 PM.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Soft warning: active subscription / upcoming orders (non-blocking) */}
            {!isCheckLoading &&
              preCheck?.canDelete &&
              (preCheck.activeSubscriptionCount > 0 ||
                preCheck.upcomingOrderCount > 0) && (
                <div className="rounded-md bg-orange-50 p-3 text-xs text-orange-800 dark:bg-orange-950 dark:text-orange-200">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="font-semibold">
                        Heads up before you continue
                      </p>
                      {preCheck.activeSubscriptionCount > 0 && (
                        <p>
                          You have{" "}
                          <span className="font-semibold">
                            {preCheck.activeSubscriptionCount} active{" "}
                            {preCheck.activeSubscriptionCount === 1
                              ? "subscription"
                              : "subscriptions"}
                          </span>{" "}
                          that will be cancelled.
                        </p>
                      )}
                      {preCheck.upcomingOrderCount > 0 && (
                        <p>
                          You have{" "}
                          <span className="font-semibold">
                            {preCheck.upcomingOrderCount} upcoming{" "}
                            {preCheck.upcomingOrderCount === 1
                              ? "order"
                              : "orders"}
                          </span>{" "}
                          that will be cancelled.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

            {/* Static info list */}
            <div className="rounded-md bg-red-50 p-3 text-xs text-red-800 dark:bg-red-950 dark:text-red-200">
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Your profile and health data will be permanently removed
                </li>
                <li>All active subscriptions will be cancelled</li>
                <li>You will not be able to recover this account</li>
                <li>Order history will be kept for record purposes</li>
              </ul>
            </div>

            <div className="space-y-2">
              <Label htmlFor="delete-password" className="text-sm font-medium">
                Enter your password to confirm
              </Label>
              <Input
                id="delete-password"
                type="password"
                placeholder="Enter your current password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isPending || !preCheck?.canDelete}
              />
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 flex-col px-4 py-16 sm:flex-row sm:px-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isPending}
            className="w-full sm:w-auto"
            size="sm2"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={!canConfirm}
            className="w-full sm:w-auto"
            size="sm2"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Deleting...
              </>
            ) : (
              "Delete My Account"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
