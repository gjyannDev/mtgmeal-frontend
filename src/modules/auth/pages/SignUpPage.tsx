import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import AuthForm from "../components/AuthForm";

export default function SignUpPage() {
  return (
    <section className="min-h-screen flex justify-center py-40">
      <Helmet>
        <title>Sign Up | MTG Meal</title>
      </Helmet>
      <div className="w-full max-w-md p-6">
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-xl text-black text-center">
            Welcome to MTG Meal
          </h1>
          <p className="font-body text-sm text-center text-black-secondary">
            Almost there! Just enter your details
          </p>
        </div>
        <Card className="w-full max-w-lg rounded-2xl border-none shadow-sm mt-16 py-32">
          <CardContent>
            <AuthForm />
          </CardContent>
        </Card>
        <div className="text-center mt-24">
          <p className="text-xs">
            Already have an account?
            <span className="text-primary">
              <Link to="/signin"> Sign in</Link>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
