import { useState } from "react";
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
import {
  useAdminSignIn,
  useCustomerSignIn,
  useKitchenSignIn,
  useSignUp,
} from "@/modules/auth/hooks/auth.hooks";
import type {
  AuthValues,
  SignInParams,
  SignUpParams,
} from "@/modules/auth/types/auth.types";
import { UserRoleEnum, type UserRole } from "@/modules/user/types/user.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type z from "zod";
import { signInSchema, signUpSchema } from "../auth.schema";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { syncGuestCartToUser } from "@/modules/meal-plans/stores/use-user-cart";
import { CheckboxField } from "@/my-components/form/CheckboxField";
import { PrivacyPolicyModal } from "./PrivacyPolicyModal";

export default function AuthForm() {
  const { pathname } = useLocation();
  const formType = pathname.startsWith("/signup");
  const role: UserRole = pathname.startsWith("/admin")
    ? "admin"
    : pathname.startsWith("/kitchen")
      ? "kitchen"
      : pathname.startsWith("/rider")
        ? "rider"
        : "customer";
  const navigate = useNavigate();
  const checkIfCustomer = !formType && role === UserRoleEnum.customer;
  const schema = formType ? signUpSchema : signInSchema;
  const queryClient = useQueryClient();

  const form = useForm<AuthValues>({
    resolver: zodResolver(schema),
  });

  const {
    handleSubmit,
    register,
    control,
    formState: { errors, isSubmitting },
  } = form;

  const [isPolicyOpen, setIsPolicyOpen] = useState(false);

  const { setUser, clearUser } = useAuthUserStore();

  const { mutate: customerSignIn, isPending: isSigningIn } =
    useCustomerSignIn();
  const { mutate: customerSignUp, isPending: isSigningUp } = useSignUp();
  const { mutate: adminSignIn, isPending: isAdminSigningIn } = useAdminSignIn();
  const { mutate: kitchenSignIn, isPending: isKitchenSigningIn } =
    useKitchenSignIn();

  const handleOnSubmit = (data: z.infer<typeof schema>) => {
    if (!formType) {
      if (role === UserRoleEnum.customer) {
        customerSignIn(data as SignInParams, {
          onSuccess: async (user) => {
            toast.success("Welcome back!");

            setUser(user);
            syncGuestCartToUser(user._id);

            await queryClient.invalidateQueries({ queryKey: ["auth"] });
            navigate("/");
          },
          onError: () => {
            toast.error("Sign in failed! Please check your credentials.");
          },
        });
      } else if (role === UserRoleEnum.admin) {
        adminSignIn(data as SignInParams, {
          onSuccess: async () => {
            toast.success("Welcome back, Admin!");

            clearUser();

            await queryClient.invalidateQueries({ queryKey: ["auth"] });
            navigate("/admin");
          },
          onError: () => {
            toast.error("Sign in failed! Please check your credentials.");
          },
        });
      } else if (role === UserRoleEnum.kitchen) {
        kitchenSignIn(data as SignInParams, {
          onSuccess: async () => {
            toast.success("Welcome back, Kitchen Staff!");

            clearUser();

            await queryClient.invalidateQueries({ queryKey: ["auth"] });
            navigate("/kitchen");
          },
          onError: () => {
            toast.error("Sign in failed! Please check your credentials.");
          },
        });
      }
      return;
    }

    customerSignUp(data as SignUpParams, {
      onSuccess: () => {
        toast.success("Account created!");
        navigate("/email/verify", { state: { email: data.email } });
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
            {checkIfCustomer && (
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

          {/* Privacy Policy Checkbox */}
          {formType && (
            <Field>
              <div className="flex items-start gap-2">
                <CheckboxField
                  name="agreedToPrivacyPolicy"
                  control={control}
                  hideLabel
                  error={errors.agreedToPrivacyPolicy?.message}
                  className="flex flex-col"
                />
                <p className="text-sm text-black-secondary leading-snug mt-0.5">
                  I Agree to the term and conditions of{" "}
                  <button
                    type="button"
                    className="text-primary underline underline-offset-2 hover:opacity-80"
                    onClick={() => setIsPolicyOpen(true)}
                  >
                    Privacy Act.
                  </button>
                </p>
              </div>
            </Field>
          )}
        </FieldGroup>
      </FieldSet>

      <PrivacyPolicyModal open={isPolicyOpen} onOpenChange={setIsPolicyOpen} />

      <Button
        type="submit"
        data-testid={formType ? "auth-signup-btn" : "auth-signin-btn"}
        variant="default"
        size="sm"
        className="w-full"
        disabled={
          isSigningIn ||
          isSigningUp ||
          isSubmitting ||
          isAdminSigningIn ||
          isKitchenSigningIn
        }
      >
        {isSigningIn ||
        isSigningUp ||
        isSubmitting ||
        isAdminSigningIn ||
        isKitchenSigningIn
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
