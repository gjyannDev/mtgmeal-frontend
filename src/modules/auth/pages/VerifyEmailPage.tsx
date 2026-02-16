import { Button } from "@/components/ui/button";
import { Link, useParams, useNavigate } from "react-router-dom";
import EmailRead from "@/assets/images/email-read.svg";
import { useVerifyEmail } from "../hooks/auth.hooks";
import { useEffect } from "react";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { useQueryClient } from "@tanstack/react-query";
import { syncGuestCartToUser } from "@/modules/meal-plans/stores/use-user-cart";

export default function VerifyEmailPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { setUser } = useAuthUserStore();
  const queryClient = useQueryClient();

  const { data: user, isSuccess, isError } = useVerifyEmail(code ?? "");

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
        <div>
          <p className="font-body text-sm text-black-secondary lg:text-lg">
            The link is either invalid or expired.
            <span className="text-primary">
              <Link to=""> Get a new link</Link>
            </span>
          </p>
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
