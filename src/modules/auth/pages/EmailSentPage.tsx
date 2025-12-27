import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import SendEmail from "@/assets/images/email-send-png.png";

export default function PendingVerifyEmailPage() {
  const { pathname, state } = useLocation();
  const email = state?.email;
  const verifyType = pathname.includes("/verify");
  const resetType = pathname.includes("/reset");

  //TODO: So in the resend email it should not re use the /password/forgot create new endpoint for this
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

        <Button variant="default" size="sm" className="">
          <Link to="/password/forgot">Resend Email</Link>
        </Button>
      </div>
    </section>
  );
}
