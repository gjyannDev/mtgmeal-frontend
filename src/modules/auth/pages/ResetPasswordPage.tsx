import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { navigate } from "@/lib/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import type z from "zod";
import { resetPasswordSchema } from "../auth.schema";
import { useResetUserPassword } from "../hooks/auth.hooks";
import InvalidLinkPage from "./InvalidLinkPage";

export default function ResetPasswordPage() {
  const [searchparams] = useSearchParams();
  const verificationCode = searchparams.get("code") ?? "";
  const exp = Number(searchparams.get("exp"));
  const now = Date.now();
  const linkIsValid = verificationCode && exp && exp > now;

  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = form;

  const { mutate: resetPassword } = useResetUserPassword();

  const handleOnSubmit = (data: z.infer<typeof resetPasswordSchema>) => {
    resetPassword(
      {
        verificationCode,
        password: data.newPassword,
      },
      {
        onSuccess: () => {
          toast.success("Password Reset Successfull.");
          navigate("/signin");
        },
        onError: () => {
          toast.error("Password Reset Unsuccessfull.");
        },
      }
    );
  };

  return (
    <>
      {linkIsValid ? (
        <section className="min-h-screen flex justify-center py-40">
          <div className="w-full max-w-md p-6">
            <div className="flex flex-col gap-4">
              <h1 className="font-display text-xl text-black text-center">
                Set New Password
              </h1>

              <p className="font-body text-sm text-center text-black-secondary">
                You can now set new password
              </p>
            </div>
            <Card className="w-full max-w-lg rounded-2xl border-none shadow-sm mt-16 py-32">
              <CardContent>
                <form onSubmit={handleSubmit(handleOnSubmit)}>
                  <FieldSet>
                    <FieldGroup>
                      {/* Password */}
                      <Field>
                        <FieldLabel htmlFor="newPassword">
                          New Password
                        </FieldLabel>
                        <Input
                          id="newPassword"
                          type="password"
                          autoComplete="new-password"
                          placeholder="Enter new password"
                          className="placeholder:text-sm placeholder:text-placeholder"
                          {...register("newPassword")}
                        />
                        <FieldError>{errors.newPassword?.message}</FieldError>
                      </Field>

                      {/* Confirm Password */}
                      <Field>
                        <FieldLabel htmlFor="confirmPassword">
                          Confirm Password
                        </FieldLabel>
                        <Input
                          id="confirmPassword"
                          type="password"
                          autoComplete="confirm-password"
                          placeholder="Re-enter new password"
                          className="placeholder:text-sm placeholder:text-placeholder"
                          {...register("confirmPassword")}
                        />
                        <FieldError>
                          {errors.confirmPassword?.message}
                        </FieldError>
                      </Field>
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
      ) : (
        <InvalidLinkPage />
      )}
    </>
  );
}
