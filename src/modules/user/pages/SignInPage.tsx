import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router-dom";
import type z from "zod";
import type { UserRole } from "../types/user.types";
import { signInSchema } from "../user.schema";

export default function SignInPage() {
  const { pathname } = useLocation();

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
  });

  const handleOnSubmit = (data: z.infer<typeof signInSchema>) => {

  };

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
    <section className="min-h-screen flex justify-center py-40">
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
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleOnSubmit)}
                className="space-y-6 max-w-sm mx-auto"
              >
                {/* Email Field */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="Enter email"
                          autoComplete="email"
                          className="placeholder:text-sm placeholder:text-placeholder"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Password field */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          autoComplete="password"
                          placeholder="Enter password"
                          className="placeholder:text-sm placeholder:text-placeholder"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription className="text-black-secondary">
                        <Link to="">Forgot Password?</Link>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  variant="default"
                  size="sm"
                  className="w-full"
                >
                  Sign in
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div className="text-center mt-24">
          <p className="text-xs">
            Don't have an account?
            <span className="text-primary">
              <Link to=""> Sign up</Link>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
