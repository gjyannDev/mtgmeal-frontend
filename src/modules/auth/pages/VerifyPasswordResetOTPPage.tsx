import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { verifyOTPSchema } from "../auth.schema";
import type z from "zod";
import SendEmail from "@/assets/images/email-send-png.png";
import { OTPField } from "@/my-components/form/OTPField";
import { useSendPasswordResetEmail } from "../hooks/auth.hooks";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";

type VerifyFormValues = z.infer<typeof verifyOTPSchema>;

export default function VerifyPasswordResetOTPPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const email: string | undefined = state?.email;

  const { buildCallbacks: buildResendCallbacks } = useMutationCallbacks({
    entityName: "Reset code",
  });

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<VerifyFormValues>({
    resolver: zodResolver(verifyOTPSchema),
    defaultValues: { code: "" },
  });

  const { mutate: resendCode, isPending: isResending } =
    useSendPasswordResetEmail();

  useEffect(() => {
    if (!email) {
      navigate("/password/forgot", { replace: true });
    }
  }, [email, navigate]);

  const onSubmit = (data: VerifyFormValues) => {
    if (!email) return;

    navigate("/password/reset", { state: { email, code: data.code } });
  };

  const handleResend = () => {
    if (!email) return;

    resendCode(
      email,
      buildResendCallbacks("resend", "Check your inbox", {
        successMessage: "New reset code sent! Check your inbox.",
      }),
    );
  };

  if (!email) return null;

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 gap-8">
      <Helmet>
        <title>Verify Reset Code | MTG Meal</title>
      </Helmet>
      <div className="space-y-4">
        <img
          src={SendEmail}
          alt="password reset"
          className="h-124 mx-auto lg:h-172"
        />
        <h1 className="font-display text-3xl lg:text-4xl">Check Your Email</h1>
        <p className="font-body text-sm text-black-secondary lg:text-base">
          We sent a 6-digit code to <strong>{email}</strong>. Enter it below to
          continue resetting your password.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-6"
      >
        <FieldSet>
          <FieldGroup>
            <OTPField
              name="code"
              control={control}
              srOnlyLabel
              error={errors.code?.message}
              disabled={isSubmitting}
            />
          </FieldGroup>
        </FieldSet>

        <div className="space-y-3">
          <Button
            type="submit"
            variant="default"
            size="sm"
            className="w-full"
            disabled={isSubmitting}
          >
            Continue
          </Button>

          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
            <span>Didn&apos;t receive the code?</span>
            <button
              type="button"
              className="text-primary underline underline-offset-2 hover:opacity-80 disabled:opacity-50"
              onClick={handleResend}
              disabled={isResending}
            >
              {isResending ? "Sending..." : "Resend"}
            </button>
          </div>
        </div>
      </form>

      <Button variant="ghost" size="sm" asChild>
        <Link to="/password/forgot">Back to Forgot Password</Link>
      </Button>
    </section>
  );
}
