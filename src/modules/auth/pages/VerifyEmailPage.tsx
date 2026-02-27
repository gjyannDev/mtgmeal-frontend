import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useParams, useNavigate } from "react-router-dom";
import EmailRead from "@/assets/images/email-read.svg";
import {
  useVerifyEmail,
  useResendVerificationEmail,
} from "../hooks/auth.hooks";
import { useEffect, useState } from "react";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { useQueryClient } from "@tanstack/react-query";
import { syncGuestCartToUser } from "@/modules/meal-plans/stores/use-user-cart";
import { toast } from "sonner";

export default function VerifyEmailPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { setUser } = useAuthUserStore();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");

  const { data: user, isSuccess, isError } = useVerifyEmail(code ?? "");
  const { mutate: resendEmail, isPending } = useResendVerificationEmail();

  // Store user and redirect to onboarding after successful verification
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

  const handleResend = () => {
    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    resendEmail(email.trim(), {
      onSuccess: () => {
        toast.success("Verification email sent! Check your inbox.");
        setEmail("");
      },
      onError: () => {
        toast.error(
          "Failed to resend email. Please check your address and try again.",
        );
      },
    });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 gap-8">
      <div className="space-y-6">
        <img
          src={EmailRead}
          alt="email png"
          className="h-124 mx-auto lg:h-172"
        />
        <h1 className="font-display text-3xl lg:text-4xl">
          {isSuccess ? "Email Successfully Verified!" : "Invalid Link"}
        </h1>
        {isSuccess && (
          <p className="text-sm text-muted-foreground">
            Redirecting you to complete your profile...
          </p>
        )}
      </div>
      {isError && (
        <div className="w-full max-w-xs space-y-4">
          <p className="font-body text-sm text-black-secondary lg:text-base">
            The link is either invalid or expired. Enter your email to get a new
            verification link.
          </p>
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleResend()}
            className="placeholder:text-sm placeholder:text-placeholder"
          />
          <Button
            variant="default"
            size="sm"
            className="w-full"
            onClick={handleResend}
            disabled={isPending}
          >
            {isPending ? "Sending..." : "Resend Verification Email"}
          </Button>
        </div>
      )}
      <div className="max-w-xs space-y-12 lg:max-w-md">
        {isSuccess ? (
          <Button variant="default" size="sm" asChild>
            <Link to="/onboarding">Complete Profile Now</Link>
          </Button>
        ) : (
          <Button variant="default" size="sm" asChild>
            <Link to="/">Back to home</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
