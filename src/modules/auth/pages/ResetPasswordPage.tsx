import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type z from "zod";
import { resetPasswordSchema } from "../auth.schema";
import { useResetUserPassword } from "../hooks/auth.hooks";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { PasswordField } from "@/my-components/form/PasswordField";

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const email: string | undefined = state?.email;
  const code: string | undefined = state?.code;

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = form;

  const { mutate: resetPassword } = useResetUserPassword();

  const { buildCallbacks: buildResetCallbacks } = useMutationCallbacks({
    entityName: "Password",
  });

  useEffect(() => {
    if (!email || !code) {
      navigate("/password/forgot", { replace: true });
    }
  }, [email, code, navigate]);

  const handleOnSubmit = (data: ResetPasswordFormValues) => {
    if (!email || !code) return;

    resetPassword(
      {
        email,
        code,
        password: data.newPassword,
      },
      buildResetCallbacks(
        "reset",
        "You can now sign in with your new password",
        {
          successMessage: "Password reset successful.",
          onSuccess: () => navigate("/signin"),
        },
      ),
    );
  };

  if (!email || !code) return null;

  return (
    <section className="min-h-screen flex justify-center py-40">
      <Helmet>
        <title>Set New Password | MTG Meal</title>
      </Helmet>
      <div className="w-full max-w-md p-6">
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-xl text-black text-center">
            Set New Password
          </h1>
          <p className="font-body text-sm text-center text-black-secondary">
            Enter a new password for <strong>{email}</strong>.
          </p>
        </div>
        <Card className="w-full max-w-lg rounded-2xl border-none shadow-sm mt-16 py-32">
          <CardContent>
            <form onSubmit={handleSubmit(handleOnSubmit)}>
              <FieldSet>
                <FieldGroup>
                  {/* New Password */}
                  <PasswordField
                    name="newPassword"
                    label="New Password"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    register={register}
                    error={errors.newPassword?.message}
                  />

                  {/* Confirm Password */}
                  <PasswordField
                    name="confirmPassword"
                    label="Confirm Password"
                    placeholder="Re-enter new password"
                    autoComplete="confirm-password"
                    register={register}
                    error={errors.confirmPassword?.message}
                  />
                </FieldGroup>
              </FieldSet>

              <Button
                type="submit"
                data-testid="reset-password-btn"
                variant="default"
                size="sm"
                className="w-full mt-24"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Resetting Password" : "Reset Password"}
              </Button>
            </form>
          </CardContent>
        </Card>
        <div className="flex gap-4 mt-24 items-center justify-center">
          <ArrowLeftIcon />
          <p className="text-sm">
            <Link to="/signin">Back to Sign in</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
