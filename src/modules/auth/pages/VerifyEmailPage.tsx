import { Button } from "@/components/ui/button";
import { Link, useParams } from "react-router-dom";
import EmailRead from "../../customer/assets/images/email-read.svg";
import { useVerifyEmail } from "../../user/hooks/user.hooks";

export default function VerifyEmailPage() {
  const { code } = useParams();

  const { isSuccess, isError } = useVerifyEmail(code ?? "");

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 gap-8">
      <div className="space-y-6">
        <img
          src={EmailRead}
          alt="email png"
          className="h-124 mx-auto lg:h-172"
        />
        <h1 className="font-display text-3xl lg:text-4xl">
          {isSuccess ? "Email Successfully Verified." : "Invalid Link"}
        </h1>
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
        <Button variant="default" size="sm" className="">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    </section>
  );
}
