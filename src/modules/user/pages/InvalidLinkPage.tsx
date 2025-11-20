import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import InvalidLinkImg from "../../customer/assets/images/invalid.svg";

export default function InvalidLinkPage() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 gap-8">
      <div className="space-y-8">
        <img
          src={InvalidLinkImg}
          alt="email png"
          className="h-124 mx-auto lg:h-172"
        />
        <h1 className="font-display text-3xl lg:text-4xl">
          Invalid or Expired Link
        </h1>
      </div>
      <div className="max-w-xs space-y-12 lg:max-w-md">
        <p className="font-body text-sm text-black-secondary lg:text-lg">
          The link is either invalid or expired.
        </p>
        <Button variant="default" size="sm" className="">
          <Link to="/password/forgot">Request a new password</Link>
        </Button>
      </div>
    </section>
  );
}
