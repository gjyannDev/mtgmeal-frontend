import { useLocation } from "react-router-dom";
import type { UserRole } from "../types/user.types";

export default function SignInPage() {
  const { pathname } = useLocation();

  const intent: UserRole = pathname.startsWith("/admin")
    ? "admin"
    : pathname.startsWith("/rider")
    ? "rider"
    : "customer";

  const handleHeaderChangePerRole = (): string => {
    return intent === "customer"
      ? "Sign in to your account"
      : intent === "admin"
      ? "Admin Dashboard Sign in"
      : "Rider Dashboard Sign in";
  };

  return (
    <section>
      <div>
        <div className="flex flex-col gap">
          <h1 className="font-display">{handleHeaderChangePerRole()}</h1>
          {intent === "customer" && (
            <p className="font-body">
              Welcome Back! Please enter your details.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
