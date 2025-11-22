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
import { useSignIn, useSignUp } from "@/modules/auth/hooks/auth.hooks";
import type {
  AuthValues,
  SignInParams,
  SignUpParams,
} from "@/modules/auth/types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import type z from "zod";
import { signInSchema, signUpSchema } from "../auth.schema";

export default function AuthForm() {
  const { pathname } = useLocation();
  const formType = pathname.startsWith("/signup");
  const navigate = useNavigate();

  const schema = formType ? signUpSchema : signInSchema;

  const form = useForm<AuthValues>({
    resolver: zodResolver(schema),
  });

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = form;

  const { mutate: signIn, isPending: isSigningIn } = useSignIn();
  const { mutate: signUp, isPending: isSigningUp } = useSignUp();

  const handleOnSubmit = (data: z.infer<typeof schema>) => {
    if (!formType) {
      signIn(data as SignInParams, {
        onSuccess: () => {
          toast.success("Welcome back!");
          navigate("/");
        },
        onError: () => {
          toast.error("Sign in failed! Please check your credentials.");
        },
      });
      return;
    }

    signUp(data as SignUpParams, {
      onSuccess: () => {
        toast.success("Account created!");
        navigate("/email/verify");
      },
      onError: () => {
        toast.error("Sign up failed! Please check your credentials.");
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
            <FieldError>{errors.password?.message}</FieldError>
            {!formType && (
              <FieldDescription className="text-black-secondary">
                <Link to="/password/forgot">Forgot Password?</Link>
              </FieldDescription>
            )}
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
        disabled={isSigningIn || isSigningUp || isSubmitting}
      >
        {isSigningIn || isSigningUp || isSubmitting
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
