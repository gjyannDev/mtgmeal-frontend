import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { navigate } from "@/lib/navigation";
import { ResetPasswordSelfServiceSchema } from "@/modules/auth/auth.schema";
import {
  useChangePasswordSelfService,
  useSignout,
} from "@/modules/auth/hooks/auth.hooks";
import type { ResetPasswordSerlfServiceFormValues } from "@/modules/auth/types/auth.types";
import { useCheckoutSelectionStore } from "@/modules/meal-plans/stores/plan-selection.store";
import { useSubscriptionStore } from "@/modules/orders/stores/orders.store";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { DeleteAccountDialog } from "./DeleteAccountDialog";

export default function SecurityDetailsPage() {
  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Password",
  });

  const form = useForm<ResetPasswordSerlfServiceFormValues>({
    resolver: zodResolver(ResetPasswordSelfServiceSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = form;

  const { user } = useAuthUserStore();

  const { mutate: changePassword } = useChangePasswordSelfService();
  const { mutate: signOut } = useSignout();
  const { clearUser } = useAuthUserStore();
  const { clearSelection } = useCheckoutSelectionStore();
  const { clearSubscription } = useSubscriptionStore();

  const handleOnSubmit = (data: ResetPasswordSerlfServiceFormValues) => {
    if (!user?._id) {
      toast.error("Missing ID.");
    }

    changePassword(
      {
        userId: user?._id ?? "",
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      },
      buildCallbacks("change", "", {
        onSuccess: [
          () => clearUser(),
          () => clearSelection(),
          () => clearSubscription(),
          () => signOut(),
          () => navigate("/signin"),
        ],
      }),
    );
  };

  return (
    <div className="space-y-6">
      <Card className="border-sm">
        <CardHeader>
          <CardTitle className="text-black">Security</CardTitle>
          <CardDescription className="text-black-secondary">
            Manage your password and change it.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(handleOnSubmit)}
            className="w-full md:w-1/2 lg:w-1/3"
          >
            <FieldSet>
              <FieldGroup>
                {/* Current Password */}
                <TextField
                  name="currentPassword"
                  label="Current Password"
                  type="password"
                  placeholder="Enter current password"
                  register={register}
                  error={errors.currentPassword?.message}
                />

                {/* New Password */}
                <TextField
                  name="newPassword"
                  label="New Password"
                  type="password"
                  placeholder="Enter new password"
                  register={register}
                  error={errors.newPassword?.message}
                />

                {/* Confirm Password */}
                <TextField
                  name="confirmPassword"
                  label="Confirm New Password"
                  type="password"
                  placeholder="Confirm your new password"
                  register={register}
                  error={errors.confirmPassword?.message}
                />
              </FieldGroup>
            </FieldSet>

            <Button
              type="submit"
              variant="default"
              size="sm"
              className="w-full mt-24"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Changing Password" : "Change Password"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-sm border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
          <CardDescription>
            Permanently delete your account and all associated data. This action
            cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DeleteAccountDialog />
        </CardContent>
      </Card>
    </div>
  );
}
