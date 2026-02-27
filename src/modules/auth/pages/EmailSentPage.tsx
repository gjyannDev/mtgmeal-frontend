import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import SendEmail from "@/assets/images/email-send-png.png";
import { useResendVerificationEmail } from "../hooks/auth.hooks";
import { toast } from "sonner";

export default function PendingVerifyEmailPage() {
  const { pathname, state } = useLocation();
  const email = state?.email;
  const verifyType = pathname.includes("/verify");
  const resetType = pathname.includes("/reset");

  const { mutate: resendEmail, isPending } = useResendVerificationEmail();

  const handleResendVerification = () => {
    if (!email) {
      toast.error("Email not found. Please sign up again.");
      return;
    }

    resendEmail(email, {
      onSuccess: () => {
        toast.success("Verification email resent! Check your inbox.");
      },
      onError: () => {
        toast.error("Failed to resend email. Please try again later.");
      },
    });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 gap-8">
      <div className="space-y-4">
        <img
          src={SendEmail}
          alt="email png"
          className="h-124 mx-auto lg:h-172"
        />
        <h1 className="font-display text-3xl lg:text-4xl">
          {verifyType && "Please verify your email"}
          {resetType && "Please check your email"}
        </h1>
      </div>
      <div className="max-w-xs space-y-12 lg:max-w-md">
        <p className="font-body text-sm text-black-secondary lg:text-lg">
          {verifyType &&
            "To get started with MTG Meal, click the link in the confirmation email sent to your email address to verify your account."}
          {resetType &&
            `We sent an email to ${email}, with the reset password instruction`}
        </p>

        {verifyType ? (
          <Button
            variant="default"
            size="sm"
            disabled={isPending}
            onClick={handleResendVerification}
          >
            {isPending ? "Sending..." : "Resend Email"}
          </Button>
        ) : (
          <Button variant="default" size="sm" asChild>
            <Link to="/password/forgot">Resend Email</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
