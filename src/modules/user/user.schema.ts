import z from "zod";

export const signInSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .max(55, "Email is too long")
      .refine((val) => val.includes("@"), {
        message: "Email must contain '@'",
      })
      .transform((v) => v.toLowerCase()),
    password: z
      .string()
      .min(8, "Password must be atleast 8 characters")
      .max(55, "Password is too long")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
        "Must include upper, lower, number, and symbol"
      ),
  })
  .strict();
