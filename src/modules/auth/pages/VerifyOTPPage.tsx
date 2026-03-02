import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import {
  useVerifyEmail,
  useResendVerificationEmail,
} from "../hooks/auth.hooks";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { syncGuestCartToUser } from "@/modules/meal-plans/stores/use-user-cart";
import { useQueryClient } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { useEffect } from "react";
import { verifyOTPSchema } from "../auth.schema";
import type z from "zod";
import SendEmail from "@/assets/images/email-send-png.png";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";

type VerifyOTPFormValues = z.infer<typeof verifyOTPSchema>;

export default function VerifyOTPPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const email: string | undefined = state?.email;

  const { setUser } = useAuthUserStore();
  const queryClient = useQueryClient();

  const { buildCallbacks: buildVerifyCallbacks } = useMutationCallbacks({
    entityName: "Email",
  });
  const { buildCallbacks: buildResendCallbacks } = useMutationCallbacks({
    entityName: "Verification code",
  });

  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<VerifyOTPFormValues>({
    resolver: zodResolver(verifyOTPSchema),
    defaultValues: { code: "" },
  });

  const {
    mutate: verifyOTP,
    isPending: isVerifying,
    isSuccess,
    data: user,
  } = useVerifyEmail();

  const { mutate: resendEmail, isPending: isResending } =
    useResendVerificationEmail();

  useEffect(() => {
    if (!email) {
      navigate("/signup", { replace: true });
    }
  }, [email, navigate]);

  useEffect(() => {
    if (isSuccess && user) {
      setUser(user);
      syncGuestCartToUser(user._id);
      queryClient.invalidateQueries({ queryKey: ["auth"] });

      const timer = setTimeout(() => {
        navigate("/onboarding", { replace: true });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, user, navigate, setUser, queryClient]);

  const onSubmit = (data: VerifyOTPFormValues) => {
    if (!email) return;

    verifyOTP(
      { email, code: data.code },
      buildVerifyCallbacks("verify", "Your account", {
        successMessage: "Email verified successfully!",
      }),
    );
  };

  const handleResend = () => {
    if (!email) {
      toast.error("Email not found. Please sign up again.");
      return;
    }

    resendEmail(
      email,
      buildResendCallbacks("resend", "Check your inbox", {
        successMessage: "New verification code sent! Check your inbox.",
      }),
    );
  };

  if (!email) return null;

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 gap-8">
      <div className="space-y-4">
        <img
          src={SendEmail}
          alt="email verification"
          className="h-124 mx-auto lg:h-172"
        />
        <h1 className="font-display text-3xl lg:text-4xl">
          {isSuccess ? "Email Successfully Verified!" : "Verify Your Email"}
        </h1>
        {isSuccess ? (
          <p className="text-sm text-muted-foreground">
            Redirecting you to complete your profile...
          </p>
        ) : (
          <p className="font-body text-sm text-black-secondary lg:text-base">
            We sent a 6-digit code to <strong>{email}</strong>. Enter it below
            to verify your account.
          </p>
        )}
      </div>

      {!isSuccess && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-sm space-y-6"
        >
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel className="sr-only">Verification Code</FieldLabel>
                <div className="flex justify-center">
                  <Controller
                    name="code"
                    control={control}
                    render={({ field }) => (
                      <InputOTP
                        maxLength={6}
                        value={field.value}
                        onChange={field.onChange}
                        disabled={isVerifying}
                        className="w-12 h-12 text-lg"
                      >
                        <InputOTPGroup>
                          <InputOTPSlot
                            index={0}
                            className="w-10 h-10 text-xl rounded-md"
                          />
                          <InputOTPSlot
                            index={1}
                            className="w-10 h-10 text-xl rounded-md"
                          />
                          <InputOTPSlot
                            index={2}
                            className="w-10 h-10 text-xl rounded-md"
                          />
                        </InputOTPGroup>
                        <InputOTPSeparator />
                        <InputOTPGroup>
                          <InputOTPSlot
                            index={3}
                            className="w-10 h-10 text-xl rounded-md"
                          />
                          <InputOTPSlot
                            index={4}
                            className="w-10 h-10 text-xl rounded-md"
                          />
                          <InputOTPSlot
                            index={5}
                            className="w-10 h-10 text-xl rounded-md"
                          />
                        </InputOTPGroup>
                      </InputOTP>
                    )}
                  />
                </div>
                <FieldError>{errors.code?.message}</FieldError>
              </Field>
            </FieldGroup>
          </FieldSet>

          <div className="space-y-3">
            <Button
              type="submit"
              variant="default"
              size="sm"
              className="w-full"
              disabled={isVerifying}
            >
              {isVerifying ? "Verifying..." : "Verify Email"}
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
      )}

      <div className="max-w-xs lg:max-w-md">
        {isSuccess ? (
          <Button variant="default" size="sm" asChild>
            <Link to="/onboarding">Complete Profile Now</Link>
          </Button>
        ) : (
          <Button variant="ghost" size="sm" asChild>
            <Link to="/signup">Back to Sign Up</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
