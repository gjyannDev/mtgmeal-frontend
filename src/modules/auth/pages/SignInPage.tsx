import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useLocation } from "react-router-dom";
import type { UserRole } from "../../user/types/user.types";
import AuthForm from "../components/AuthForm";

export default function SignInPage() {
  const { pathname } = useLocation();

  const intent: UserRole = pathname.startsWith("/admin")
    ? "admin"
    : pathname.startsWith("/kitchen")
      ? "kitchen"
      : pathname.startsWith("/rider")
        ? "rider"
        : "customer";

  const handleHeaderChangePerRole = (): string => {
    return intent === "customer"
      ? "Sign in to your account"
      : intent === "admin"
        ? "Admin Dashboard Sign in"
        : intent === "kitchen"
          ? "Kitchen Staff Sign in"
          : "Rider Dashboard Sign in";
  };

  return (
    <section className="min-h-screen flex justify-center py-40">
      <Helmet>
        <title>
          {intent === "customer"
            ? "Sign In"
            : intent === "admin"
              ? "Admin Sign In"
              : intent === "kitchen"
                ? "Kitchen Sign In"
                : "Rider Sign In"}
          {" | MTG Meal"}
        </title>
      </Helmet>
      <div className="w-full max-w-md p-6">
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-xl text-black text-center">
            {handleHeaderChangePerRole()}
          </h1>
          {intent === "customer" && (
            <p className="font-body text-sm text-center text-black-secondary">
              Welcome Back! Please enter your details.
            </p>
          )}
        </div>
        <Card className="w-full max-w-lg rounded-2xl border-none shadow-sm mt-16 py-32">
          <CardContent>
            <AuthForm />
          </CardContent>
        </Card>
        {intent === "customer" && (
          <div className="text-center mt-24">
            <p className="text-xs">
              Don't have an account?
              <span className="text-primary">
                <Link to="/signup"> Sign up</Link>
              </span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
