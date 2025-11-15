import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import type z from "zod";
import { useSignIn } from "../hooks/user.hooks";
import type { AuthValues } from "../types/user.types";
import { signInSchema, signUpSchema } from "../user.schema";

export default function AuthForm() {
  const { pathname } = useLocation();
  const formType = pathname.startsWith("/signup");

  const schema = formType ? signUpSchema : signInSchema;

  const form = useForm<AuthValues>({
    resolver: zodResolver(schema),
  });

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = form;

  const { mutate: signIn, isPending } = useSignIn();

  const handleOnSubmit = (data: z.infer<typeof schema>) => {
    signIn(data, {
      onSuccess: () => {
        toast.success("Welcome back!");
      },
      onError: () => {
        toast.error("Sign in failed! Please check your credentials.");
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit(handleOnSubmit)}
      className="space-y-6 max-w-sm mx-auto"
      noValidate
    >
      <FieldSet>
        <FieldGroup>
          {/* Email */}
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Enter email"
              className="placeholder:text-sm placeholder:text-placeholder"
              {...register("email")}
            />
            <FieldError>{errors.email?.message}</FieldError>
          </Field>

          {/* Password */}
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter password"
              className="placeholder:text-sm placeholder:text-placeholder"
              {...register("password")}
            />
            {!formType && (
              <FieldDescription className="text-black-secondary">
                <Link to="">Forgot Password?</Link>
              </FieldDescription>
            )}
            <FieldError>{errors.password?.message}</FieldError>
          </Field>

          {/* Confirm Password */}
          {formType && (
            <Field>
              <FieldLabel htmlFor="confirmPassword">
                Confirm Password
              </FieldLabel>
              <Input
                id="confirmPassword"
                type="password"
                autoComplete="confirm-password"
                placeholder="Re-enter password"
                className="placeholder:text-sm placeholder:text-placeholder"
                {...register("confirmPassword")}
              />
              <FieldError>{errors.confirmPassword?.message}</FieldError>
            </Field>
          )}
        </FieldGroup>
      </FieldSet>

      <Button
        type="submit"
        variant="default"
        size="sm"
        className="w-full"
        disabled={isPending}
      >
        {isPending
          ? formType
            ? "Signing up..."
            : "Signing in..."
          : formType
          ? "Sign up"
          : "Sign in"}
      </Button>
    </form>
  );
}
