import z from "zod";

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(55, "Email is too long")
  .refine((val) => val.includes("@"), {
    message: "Email must contain '@'",
  })
  .transform((v) => v.toLowerCase());

const password = z
  .string()
  .min(8, "Password must be atleast 8 characters")
  .max(55, "Password is too long")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
    "Must include upper, lower, number, and symbol"
  );

export const signInSchema = z
  .object({
    email: email,
    password: password,
  })
  .strict();

export const signUpSchema = signInSchema
  .extend({
    confirmPassword: password,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match",
    path: ["confirmPassword"],
  });

export const sendPasswordResetEmailSchema = z.object({
  email: email,
});

export const resetPasswordSchema = signUpSchema
  .omit({
    email: true,
    password: true,
  })
  .extend({
    newPassword: password,
  });
