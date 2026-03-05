import { Helmet } from "react-helmet-async";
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
import { useSendPasswordResetEmail } from "@/modules/auth/hooks/auth.hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import type z from "zod";
import { sendPasswordResetEmailSchema } from "../auth.schema";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof sendPasswordResetEmailSchema>>({
    resolver: zodResolver(sendPasswordResetEmailSchema),
  });

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = form;

  const { mutate: sendPasswordReset } = useSendPasswordResetEmail();
  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Password reset email",
  });

  const handleOnSubmit = (
    data: z.infer<typeof sendPasswordResetEmailSchema>,
  ) => {
    sendPasswordReset(
      data.email,
      buildCallbacks("send", "Check your inbox", {
        successMessage: "Password reset code sent to your email!",
        onSuccess: () =>
          navigate("/password/verify", { state: { email: data.email } }),
      }),
    );
  };

  return (
    <section className="min-h-screen flex justify-center py-40">
      <Helmet>
        <title>Reset Password | MTG Meal</title>
      </Helmet>
      <div className="w-full max-w-md p-6">
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-xl text-black text-center">
            Reset Password
          </h1>
          <p className="font-body text-sm text-center text-black-secondary">
            No worries, we'll send you reset password instructions.
          </p>
        </div>
        <Card className="w-full max-w-lg rounded-2xl border-none shadow-sm mt-16 py-32">
          <CardContent>
            <form onSubmit={handleSubmit(handleOnSubmit)}>
              <FieldSet>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Enter email"
                      className="placeholder:text-sm placeholder:text-placeholder"
                      {...register("email")}
                    />
                    <FieldError>{errors.email?.message}</FieldError>
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Button
                type="submit"
                data-testid="send-email-btn"
                variant="default"
                size="sm"
                className="w-full mt-24"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending Email" : "Send Email"}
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
