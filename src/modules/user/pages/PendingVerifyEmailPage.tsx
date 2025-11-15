import { Button } from "@/components/ui/button";
import SendEmail from "../../customer/assets/images/email-send-png.png";
import { Link } from "react-router-dom";

export default function PendingVerifyEmailPage() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 gap-8">
      <div className="space-y-4">
        <img src={SendEmail} alt="email png" className="h-124 mx-auto lg:h-172" />
        <h1 className="font-display text-3xl lg:text-4xl">Please verify your email</h1>
      </div>
      <div className="max-w-xs space-y-12 lg:max-w-md">
        <p className="font-body text-sm text-black-secondary lg:text-lg">
          To get started with MTG Meal, click the link in the confirmation email
          sent to your email address to verify your account.
        </p>

        <Button variant="default" size="sm" className="">
          <Link to="">
            Resend Email
          </Link>
        </Button>
      </div>
    </section>
  );
}
